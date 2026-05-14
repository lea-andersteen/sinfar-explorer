import express, { Request, Response } from "express";
import { Router } from "express";

const router = Router();

router.get("/", (req: Request, res: Response): void => {
    res.send("Hello TypeScript + Node.js !");
});

export default router;
