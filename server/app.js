import "dotenv/config";
import express from "express";
import cors from "cors";
import petRoutes from "./routes/petRoutes.js";
import { requestLogger } from "./middleware/logger.js";
import { errorHandler } from "./middleware/errorHandler.js";
import{ notFound } from "./middleware/notFound.js";

const app = express();

app.use(requestLogger);
app.use(cors({ origin: "https://inf656-va-final-project-1.onrender.com/" }));
app.use(express.json());
app.use("/api/v1/pets", petRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;