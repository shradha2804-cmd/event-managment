import express from "express";
import { addEvent, deleteEvent, getEvents } from "../controller/EventController.js";

const router = express.Router();

router.post("/", addEvent);
router.get("/", getEvents);
router.delete("/:id",deleteEvent);
export default router;