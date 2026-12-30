import { authenticate, authorizeAdmin } from "../auth/auth.middleware.js";
import {Router} from "express";
import { createAirportController, searchAirportsController,getAirportController,getAirportByIataCodeController,updateAirportController,deleteAirportController } from "./airport.controller.js";

const router= Router();

router.post("/", authenticate, authorizeAdmin, createAirportController);
router.get("/", searchAirportsController);
router.get("/iata/:iataCode", getAirportByIataCodeController);
router.get("/:airportId", getAirportController);
router.patch("/:airportId", authenticate, authorizeAdmin, updateAirportController);
router.delete("/:airportId", authenticate, authorizeAdmin, deleteAirportController);

export default router;