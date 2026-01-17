import { Router } from "express";
import type { Request, Response } from "express";
import multer from "multer";

import { verifyFirebaseToken } from "../middlewares/verifyFirebaseToken.js";

const upload = multer();

export const uploadRouter = Router();

uploadRouter.post("/", verifyFirebaseToken, upload.array("file", 10), (req: Request, res: Response) => {
    console.log(req.files);
    res.status(200).json({ message: "Upload endpoint hit" });
});
