import express, { Router } from "express";
import { uploadFile, compareFiles } from "../controllers/fileController";

const router: Router = express.Router();

/**
 * POST /api/v1/files/upload
 * Upload a file with associated tags
 */
router.post("/upload", uploadFile);

/**
 * POST /api/v1/files/compare
 * Compare two files
 */
router.post("/compare", compareFiles);

export default router;
