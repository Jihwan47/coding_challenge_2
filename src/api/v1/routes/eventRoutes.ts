import express, { Router } from "express";
import * as eventController from "../controllers/eventController";

const router: Router = express.Router();

// GET endpoint to get health status
router.get("/health", (req, res) => {
    res.json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    });
});

router.get("/event", eventController.retrieveEvent);
router.get("/events/:id", eventController.retrieveEventById);
router.get("/events/:id/popularity", eventController.popularityScore);
router.post("/event", eventController.createEvent);
router.delete("/events/:id", eventController.deleteEvent);
