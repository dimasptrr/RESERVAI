import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import apiRoutes from "./routes/api.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// API Routes
app.use("/api", apiRoutes);

// Root healthcheck
app.get("/", (req, res) => {
  res.json({
    status: "ok",
    app: "RESERVAI - AI Reservoir & H2S Risk Screening API",
    version: "1.0.0",
    endpoints: [
      "/api/fields",
      "/api/wells?field=Donggi",
      "/api/wells/:id",
      "/api/field-summary?field=Donggi",
      "/api/cross-section?field=Donggi",
      "/api/predict"
    ]
  });
});

app.listen(PORT, () => {
  console.log(`🚀 RESERVAI api server is running on http://localhost:${PORT}`);
});
