// Airports, airlines and routes that the SkyRoute demo schedule is built from.

export const airportData = [
  
  {
    name: "Indira Gandhi International Airport",
    iataCode: "DEL",
    icaoCode: "VIDP",
    city: "Delhi",
    country: "India",
    countryCode: "IN",
    timezone: "Asia/Kolkata",
    coordinates: { latitude: 28.5562, longitude: 77.1000 },
    isActive: true
  },
  {
    name: "Chhatrapati Shivaji Maharaj International Airport",
    iataCode: "BOM",
    icaoCode: "VABB",
    city: "Mumbai",
    country: "India",
    countryCode: "IN",
    timezone: "Asia/Kolkata",
    coordinates: { latitude: 19.0896, longitude: 72.8656 },
    isActive: true
  },
  {
    name: "Kempegowda International Airport",
    iataCode: "BLR",
    icaoCode: "VOBL",
    city: "Bengaluru",
    country: "India",
    countryCode: "IN",
    timezone: "Asia/Kolkata",
    coordinates: { latitude: 13.1986, longitude: 77.7066 },
    isActive: true
  },
  {
    name: "Rajiv Gandhi International Airport",
    iataCode: "HYD",
    icaoCode: "VOHS",
    city: "Hyderabad",
    country: "India",
    countryCode: "IN",
    timezone: "Asia/Kolkata",
    coordinates: { latitude: 17.2403, longitude: 78.4294 },
    isActive: true
  },
  {
    name: "Chennai International Airport",
    iataCode: "MAA",
    icaoCode: "VOMM",
    city: "Chennai",
    country: "India",
    countryCode: "IN",
    timezone: "Asia/Kolkata",
    coordinates: { latitude: 12.9941, longitude: 80.1709 },
    isActive: true
  },
  {
    name: "Netaji Subhas Chandra Bose International Airport",
    iataCode: "CCU",
    icaoCode: "VECC",
    city: "Kolkata",
    country: "India",
    countryCode: "IN",
    timezone: "Asia/Kolkata",
    coordinates: { latitude: 22.6547, longitude: 88.4467 },
    isActive: true
  },
  {
    name: "Manohar International Airport",
    iataCode: "GOX",
    icaoCode: "VOGA",
    city: "Goa",
    country: "India",
    countryCode: "IN",
    timezone: "Asia/Kolkata",
    coordinates: { latitude: 15.7443, longitude: 73.8606 },
    isActive: true
  },
  {
    name: "Pune Airport",
    iataCode: "PNQ",
    icaoCode: "VAPO",
    city: "Pune",
    country: "India",
    countryCode: "IN",
    timezone: "Asia/Kolkata",
    coordinates: { latitude: 18.5822, longitude: 73.9197 },
    isActive: true
  },
  {
    name: "Jaipur International Airport",
    iataCode: "JAI",
    icaoCode: "VIJP",
    city: "Jaipur",
    country: "India",
    countryCode: "IN",
    timezone: "Asia/Kolkata",
    coordinates: { latitude: 26.8242, longitude: 75.8122 },
    isActive: true
  },
  {
    name: "Cochin International Airport",
    iataCode: "COK",
    icaoCode: "VOCI",
    city: "Kochi",
    country: "India",
    countryCode: "IN",
    timezone: "Asia/Kolkata",
    coordinates: { latitude: 10.1520, longitude: 76.4019 },
    isActive: true
  },
  {
    name: "Chaudhary Charan Singh International Airport",
    iataCode: "LKO",
    icaoCode: "VILK",
    city: "Lucknow",
    country: "India",
    countryCode: "IN",
    timezone: "Asia/Kolkata",
    coordinates: { latitude: 26.7606, longitude: 80.8893 },
    isActive: true
  },

  
  {
    name: "Dubai International Airport",
    iataCode: "DXB",
    icaoCode: "OMDB",
    city: "Dubai",
    country: "United Arab Emirates",
    countryCode: "AE",
    timezone: "Asia/Dubai",
    coordinates: { latitude: 25.2532, longitude: 55.3657 },
    isActive: true
  },
  {
    name: "Zayed International Airport",
    iataCode: "AUH",
    icaoCode: "OMAA",
    city: "Abu Dhabi",
    country: "United Arab Emirates",
    countryCode: "AE",
    timezone: "Asia/Dubai",
    coordinates: { latitude: 24.4330, longitude: 54.6511 },
    isActive: true
  },
  {
    name: "Singapore Changi Airport",
    iataCode: "SIN",
    icaoCode: "WSSS",
    city: "Singapore",
    country: "Singapore",
    countryCode: "SG",
    timezone: "Asia/Singapore",
    coordinates: { latitude: 1.3644, longitude: 103.9915 },
    isActive: true
  },
  {
    name: "London Heathrow Airport",
    iataCode: "LHR",
    icaoCode: "EGLL",
    city: "London",
    country: "United Kingdom",
    countryCode: "GB",
    timezone: "Europe/London",
    coordinates: { latitude: 51.4700, longitude: -0.4543 },
    isActive: true
  },
  {
    name: "John F. Kennedy International Airport",
    iataCode: "JFK",
    icaoCode: "KJFK",
    city: "New York",
    country: "United States",
    countryCode: "US",
    timezone: "America/New_York",
    coordinates: { latitude: 40.6413, longitude: -73.7781 },
    isActive: true
  },
  {
    name: "Paris Charles de Gaulle Airport",
    iataCode: "CDG",
    icaoCode: "LFPG",
    city: "Paris",
    country: "France",
    countryCode: "FR",
    timezone: "Europe/Paris",
    coordinates: { latitude: 49.0097, longitude: 2.5479 },
    isActive: true
  },
  {
    name: "Suvarnabhumi Airport",
    iataCode: "BKK",
    icaoCode: "VTBS",
    city: "Bangkok",
    country: "Thailand",
    countryCode: "TH",
    timezone: "Asia/Bangkok",
    coordinates: { latitude: 13.6900, longitude: 100.7501 },
    isActive: true
  },
  {
    name: "Kuala Lumpur International Airport",
    iataCode: "KUL",
    icaoCode: "WMKK",
    city: "Kuala Lumpur",
    country: "Malaysia",
    countryCode: "MY",
    timezone: "Asia/Kuala_Lumpur",
    coordinates: { latitude: 2.7456, longitude: 101.7072 },
    isActive: true
  },
  {
    name: "Hamad International Airport",
    iataCode: "DOH",
    icaoCode: "OTHH",
    city: "Doha",
    country: "Qatar",
    countryCode: "QA",
    timezone: "Asia/Qatar",
    coordinates: { latitude: 25.2731, longitude: 51.6081 },
    isActive: true
  },
  {
    name: "Frankfurt Airport",
    iataCode: "FRA",
    icaoCode: "EDDF",
    city: "Frankfurt",
    country: "Germany",
    countryCode: "DE",
    timezone: "Europe/Berlin",
    coordinates: { latitude: 50.0379, longitude: 8.5622 },
    isActive: true
  }
];

export const airlineData = [
  {
    name: "Air India",
    iataCode: "AI",
    icaoCode: "AIC",
    country: "India",
    isActive: true
  },
  {
    name: "IndiGo",
    iataCode: "6E",
    icaoCode: "IGO",
    country: "India",
    isActive: true
  },
  {
    name: "Vistara",
    iataCode: "UK",
    icaoCode: "VTI",
    country: "India",
    isActive: true
  },
  {
    name: "Akasa Air",
    iataCode: "QP",
    icaoCode: "AKJ",
    country: "India",
    isActive: true
  },
  {
    name: "Emirates",
    iataCode: "EK",
    icaoCode: "UAE",
    country: "United Arab Emirates",
    isActive: true
  },
  {
    name: "Qatar Airways",
    iataCode: "QR",
    icaoCode: "QTR",
    country: "Qatar",
    isActive: true
  },
  {
    name: "Singapore Airlines",
    iataCode: "SQ",
    icaoCode: "SIA",
    country: "Singapore",
    isActive: true
  },
  {
    name: "British Airways",
    iataCode: "BA",
    icaoCode: "BAW",
    country: "United Kingdom",
    isActive: true
  },
  {
    name: "Lufthansa",
    iataCode: "LH",
    icaoCode: "DLH",
    country: "Germany",
    isActive: true
  },
  {
    name: "Thai Airways",
    iataCode: "TG",
    icaoCode: "THA",
    country: "Thailand",
    isActive: true
  }
];

export const flightRoutes = [
  // Domestic routes
  ["DEL", "BOM"],
  ["BOM", "DEL"],
  ["DEL", "BLR"],
  ["BLR", "DEL"],
  ["DEL", "HYD"],
  ["HYD", "DEL"],
  ["BOM", "BLR"],
  ["BLR", "BOM"],
  ["DEL", "MAA"],
  ["MAA", "DEL"],
  ["DEL", "CCU"],
  ["CCU", "DEL"],
  ["BLR", "BOM"],
  ["BOM", "HYD"],
  ["BLR", "HYD"],
  ["MAA", "BLR"],
  ["CCU", "BOM"],
  ["DEL", "GOX"],
  ["BOM", "GOX"],
  ["DEL", "PNQ"],
  ["DEL", "JAI"],
  ["DEL", "COK"],
  ["DEL", "LKO"],

  // International routes from India
  ["DEL", "DXB"],
  ["DXB", "DEL"],
  ["BOM", "DXB"],
  ["DXB", "BOM"],
  ["DEL", "AUH"],
  ["AUH", "DEL"],
  ["BOM", "SIN"],
  ["SIN", "BOM"],
  ["BLR", "SIN"],
  ["SIN", "BLR"],
  ["DEL", "LHR"],
  ["LHR", "DEL"],
  ["DEL", "JFK"],
  ["JFK", "DEL"],
  ["DEL", "CDG"],
  ["CDG", "DEL"],
  ["BLR", "BKK"],
  ["BKK", "BLR"],
  ["MAA", "KUL"],
  ["KUL", "MAA"],
  ["HYD", "DOH"],
  ["DOH", "HYD"],
  ["BOM", "FRA"],
  ["FRA", "BOM"],

  ["DXB", "LHR"],
  ["LHR", "DXB"],
  ["SIN", "BKK"],
  ["BKK", "SIN"],
  ["DOH", "CDG"],
  ["CDG", "DOH"]
] as const;
