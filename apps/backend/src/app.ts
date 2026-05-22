import express, { Express } from "express";
import dotenv from "dotenv";
import cors from "cors";
import corsOptions from "../config/cors";
import fileRoutes from "./api/v1/routes/fileRoutes";

const app: Express = express();
dotenv.config();
app.use(express.json());

app.use(cors(corsOptions))

app.get("/", (_req, res) => {
    res.send("Hello World!");
});

interface HealthCheckResponse {
    status: string;
    uptime: number;
    timestamp: string;
    version: string;
};

app.get("/api/v1/health", (_req, res) => {
    const healthData: HealthCheckResponse = {
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: process.env.VERSION || "1.0.0"
    };

    res.status(200).json(healthData);
});

app.use("/api/v1/files/", fileRoutes);

export default app;