import { Router } from "express";

import { pool } from "../db/pool";

const router = Router();

router.get("/time", async (_req, res, next) => {
  try {
    const result = await pool.query<{ now: string }>("SELECT NOW()");
    res.json({ serverTime: result.rows[0]?.now });
  } catch (error) {
    next(error);
  }
});

export default router;
