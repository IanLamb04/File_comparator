import { Request, Response } from "express";
import { successResponse, errorResponse } from "../models/responseModel";
import { FileService } from "../services/fileService";
import { UploadFileRequest, CompareFilesRequest } from "../models/fileModels";

/**
 * Controller for file upload endpoint
 */
export const uploadFile = (req: Request, res: Response): void => {
    try {
        const { filename, tags } = req.body as UploadFileRequest;

        if (!filename || !tags) {
            res.status(400).json(
                errorResponse("Missing required fields: filename or tags", "MISSING_FIELDS")
            );
            return;
        }

        const result = FileService.uploadFile(filename, tags);
        res.status(200).json(successResponse(result, "File uploaded successfully"));
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        res.status(500).json(errorResponse(errorMessage, "UPLOAD_ERROR"));
    }
};

/**
 * Controller for file comparison endpoint
 */
export const compareFiles = (req: Request, res: Response): void => {
    try {
        const { fileId1, fileId2 } = req.body as CompareFilesRequest;

        if (!fileId1 || !fileId2) {
            res.status(400).json(
                errorResponse("Missing required fields: fileId1 or fileId2", "MISSING_FIELDS")
            );
            return;
        }

        const result = FileService.compareFiles(fileId1, fileId2);
        res.status(200).json(successResponse(result, "Files compared successfully"));
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        res.status(500).json(errorResponse(errorMessage, "COMPARISON_ERROR"));
    }
};
