import cors from "cors";
import express from "express";

import { verifyConnection } from "./db/pool";
import healthRouter from "./routes/health";
import sampleRouter from "./routes/sample";

const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 4000;

app.use(cors());
app.use(express.json());

app.use("/health", healthRouter);
app.use("/sample", sampleRouter);

app.get("/", (_req, res) => {
  res.json({
    status: "ok",
    message: "AI Interview Coach API",
  });
});

async function start() {
  try {
    await verifyConnection();
    console.log("Connected to PostgreSQL");
  } catch (error) {
    console.error("Unable to reach the database", error);
    process.exit(1);
  }

  app.listen(port, () => {
    console.log(`API listening on http://localhost:${port}`);
  });
}

void start();
