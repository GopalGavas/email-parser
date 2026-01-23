import express from "express";
import { errorHandler } from "./src/middleware/error.middleware.js";
import emailRouter from "./src/routes/error.routes.js";

const app = express();

app.use(express.json());

app.use("/api/emails", emailRouter);

app.use(errorHandler);

export default app;
