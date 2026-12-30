import { Airport } from "../airports/airport.model.js";
import { Airline } from "../airlines/airline.model.js";
import { Flight } from "./flight.model.js";
import { airlineData, airportData, flightRoutes } from "./flight-schedule.data.js";

const SCHEDULE_DAYS = 45;
const departureHours = [7, 13, 19];

function localDateTimeToUtc(
  dateString: string,
  hour: number,
  minute: number,
  timeZone: string
): Date {
  const [year, month, day] = dateString.split("-").map(Number);

  const utcGuess = Date.UTC(
    year,
    month - 1,
    day,
    hour,
    minute
  );

  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  });

  const parts = formatter.formatToParts(new Date(utcGuess));

  const values = Object.fromEntries(
    parts.map((part) => [part.type, part.value])
  );

  const localAsUtc = Date.UTC(
    Number(values.year),
    Number(values.month) - 1,
    Number(values.day),
    Number(values.hour),
    Number(values.minute)
  );

  const offset = localAsUtc - utcGuess;

  return new Date(utcGuess - offset);
}

function calculateDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const toRadians = (degree: number) => (degree * Math.PI) / 180;

  const earthRadius = 6371;

  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) ** 2;

  return (
    2 *
    earthRadius *
    Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  );
}

function upcomingDates(): string[] {
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
  }).format(new Date());

  return Array.from({ length: SCHEDULE_DAYS }, (_, day) => {
    const date = new Date(`${today}T00:00:00Z`);
    date.setUTCDate(date.getUTCDate() + day);
    return date.toISOString().slice(0, 10);
  });
}

/** Adds missing airports and airlines. Records that exist are left alone. */
async function ensureAirportsAndAirlines() {
  await Airport.bulkWrite(
    airportData.map((airport) => ({
      updateOne: {
        filter: { iataCode: airport.iataCode },
        update: { $setOnInsert: airport },
        upsert: true,
      },
    }))
  );

  await Airline.bulkWrite(
    airlineData.map((airline) => ({
      updateOne: {
        filter: { iataCode: airline.iataCode },
        update: { $setOnInsert: airline },
        upsert: true,
      },
    }))
  );

  const [airports, airlines] = await Promise.all([
    Airport.find({ iataCode: { $in: airportData.map((item) => item.iataCode) } }).lean(),
    Airline.find({ iataCode: { $in: airlineData.map((item) => item.iataCode) } }).lean(),
  ]);

  return {
    airportByCode: new Map(airports.map((airport) => [airport.iataCode, airport])),
    airlineByCode: new Map(airlines.map((airline) => [airline.iataCode, airline])),
  };
}

type Lookup = Awaited<ReturnType<typeof ensureAirportsAndAirlines>>;

function flightsForDay(dateString: string, { airportByCode, airlineByCode }: Lookup) {
  return flightRoutes.flatMap(([from, to], routeIndex) => {
    const departureAirport = airportByCode.get(from);
    const arrivalAirport = airportByCode.get(to);

    if (!departureAirport?.coordinates || !arrivalAirport?.coordinates) {
      return [];
    }

    const distance = calculateDistanceKm(
      departureAirport.coordinates.latitude,
      departureAirport.coordinates.longitude,
      arrivalAirport.coordinates.latitude,
      arrivalAirport.coordinates.longitude
    );

    // Estimated duration: cruising speed + ground/takeoff allowance
    const durationMinutes = Math.round((distance / 750) * 60 + 40);

    return departureHours.map((hour, slotIndex) => {
      const airlineCode =
        airlineData[(routeIndex + slotIndex) % airlineData.length].iataCode;
      const airline = airlineByCode.get(airlineCode)!;

      const departureTime = localDateTimeToUtc(
        dateString,
        hour,
        0,
        departureAirport.timezone || "UTC"
      );

      return {
        flightNumber: `${airlineCode}${200 + routeIndex * 3 + slotIndex}`,
        airline: airline._id,
        departureAirport: departureAirport._id,
        arrivalAirport: arrivalAirport._id,
        departureTime,
        arrivalTime: new Date(departureTime.getTime() + durationMinutes * 60_000),
        durationMinutes,
        aircraft: distance > 5000 ? "Boeing 787 Dreamliner" : "Airbus A320",
        stops: 0,
        cabinClasses: [
          {
            class: "economy" as const,
            totalSeats: 180,
            availableSeats: 150,
            price: Math.round(3500 + distance * 4 + slotIndex * 500),
        
            baggage: {
              cabinBaggageKg: 7,
              checkInBaggageKg: 15,
            },
        
            farePolicy: {
              refundable: false,
              freeCancellation: false,
              cancellationFee: 3500,
              freeSeatSelection: false,
              mealIncluded: false,
            },
          },
        
          {
            class: "premium_economy" as const,
            totalSeats: 30,
            availableSeats: 25,
            price: Math.round(6500 + distance * 5 + slotIndex * 500),
        
            baggage: {
              cabinBaggageKg: 7,
              checkInBaggageKg: 20,
            },
        
            farePolicy: {
              refundable: true,
              freeCancellation: false,
              cancellationFee: 2000,
              freeSeatSelection: true,
              mealIncluded: true,
            },
          },
        
          {
            class: "business" as const,
            totalSeats: 20,
            availableSeats: 15,
            price: Math.round(14000 + distance * 7 + slotIndex * 1000),
        
            baggage: {
              cabinBaggageKg: 10,
              checkInBaggageKg: 30,
            },
        
            farePolicy: {
              refundable: true,
              freeCancellation: true,
              cancellationFee: 0,
              freeSeatSelection: true,
              mealIncluded: true,
            },
          },
        ],
        status: "scheduled" as const,
        isActive: true,
      };
    });
  });
}

/**
 * Keeps demo flights available for the coming weeks, so that searches never run
 * dry. Only missing flights are added: existing ones keep their seats, prices
 * and bookings.
 */
export async function ensureFlightSchedule(): Promise<number> {
  const lookup = await ensureAirportsAndAirlines();

  const days = upcomingDates()
    .map((date) => flightsForDay(date, lookup))
    .filter((flights) => flights.length > 0);

  // A day is written in order, so its last flight exists only if all the
  // others do. That makes this check cheap on every start.
  const lastFlights = days.map((flights) => flights[flights.length - 1]);
  const existing = await Flight.find({
    flightNumber: { $in: [...new Set(lastFlights.map((flight) => flight.flightNumber))] },
    departureTime: { $in: lastFlights.map((flight) => flight.departureTime) },
  })
    .select("departureTime")
    .lean();
  const ready = new Set(existing.map((flight) => flight.departureTime.getTime()));

  let added = 0;

  for (const [index, flights] of days.entries()) {
    if (ready.has(lastFlights[index].departureTime.getTime())) continue;

    const result = await Flight.bulkWrite(
      flights.map((flight) => ({
        updateOne: {
          filter: {
            flightNumber: flight.flightNumber,
            departureTime: flight.departureTime,
          },
          update: { $setOnInsert: flight },
          upsert: true,
        },
      })),
      { ordered: true }
    );
    added += result.upsertedCount;
  }

  return added;
}

const REFRESH_INTERVAL = 6 * 60 * 60 * 1000;

/** Runs in the background: a failure here must never stop the API. */
export function startFlightSchedule(): void {
  const refresh = async () => {
    try {
      const added = await ensureFlightSchedule();
      console.log(`Flight schedule ready (${added} flights added).`);
    } catch (error) {
      console.error("Flight schedule refresh failed:", error);
    }
  };

  void refresh();
  setInterval(refresh, REFRESH_INTERVAL).unref();
}
