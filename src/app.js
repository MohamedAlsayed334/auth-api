import express from "express";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import swaggerUi from "swagger-ui-express";

import authRoutes from "./routes/auth.routes.js";
import publicRoutes from "./routes/public.routes.js";
import protectedRoutes from "./routes/protected.routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const openapiDoc = JSON.parse(
  readFileSync(join(__dirname, "openapi.json"), "utf-8"),
);

const app = express();

app.use(express.json());

app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapiDoc));

app.get("/", (req, res) => {
  res.send("Welcome to the Supabase Auth API!");
});

app.use("/auth", authRoutes);
app.use("/public", publicRoutes);
app.use("/protected", protectedRoutes);

export default app;
