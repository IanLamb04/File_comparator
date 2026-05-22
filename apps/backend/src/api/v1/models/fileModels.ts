/**
 * Request model for file upload
 */
export interface UploadFileRequest {
    filename: string;
    tags: string[];
}

/**
 * Response model for file upload
 */
export interface UploadFileResponse {
    fileId: string;
    filename: string;
    tags: string[];
    uploadedAt: string;
}

/**
 * Request model for file comparison
 */
export interface CompareFilesRequest {
    fileId1: string;
    fileId2: string;
}

/**
 * Response model for file comparison
 */
export interface CompareFilesResponse {
    fileId1: string;
    fileId2: string;
    similarities: number;
    differences: number;
    comparisonResult: string;
}
