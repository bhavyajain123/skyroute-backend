import { authenticate, authorizeAdmin } from "../auth/auth.middleware.js";

import { Router } from "express";
import {
  createAirlineController,
  getAllAirlinesController,
  getAllAirlinesByIdController,
  updateAirlineController,
  deleteAirlineController,
} from "./airline.controller.js";

const router = Router();

router.post("/", authenticate, authorizeAdmin, createAirlineController);
router.get("/", getAllAirlinesController);
router.get("/:airlineId", getAllAirlinesByIdController);
router.patch("/:airlineId", authenticate, authorizeAdmin, updateAirlineController);
router.delete("/:airlineId", authenticate, authorizeAdmin, deleteAirlineController);

export default router;
