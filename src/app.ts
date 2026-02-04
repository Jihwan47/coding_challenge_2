// main entry endpoint
import express, { Express } from "express";
import eventRoutes from "src/api/v1/routes/eventRoutes"

// Initialize Express application
const app: Express = express();

// built-in function which parse incoming request bodies with Json
app.use(express.json());

app.use("/api/v1", eventRoutes);


export default app;