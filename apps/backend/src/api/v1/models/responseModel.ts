/**
 * Represents a standard Api Response.
 * @template T - The type of the data property
 */
interface ApiResponse<T> {
    status: string;
    data?: T;
    message?: string;
    error?: { message: string; code?: string };
    timestamp?: string;
}

/**
 * creates a standard success response.
 * @param data - The data to include in the response
 * @param message - Additional information for the response
 * @returns - The success response
 */
export const successResponse = <T>(
    data: T,
    message?: string
): ApiResponse<T> => ({
    status: "success",
    data,
    message,
});


/**
 * creates a standard error response.
 * @param message - The error message
 * @param code - The error code
 * @returns - The error response
 */
export const errorResponse = (
    message: string,
    code?: string
): ApiResponse<null> => ({
    status: "error",
    error: { message, code },
    timestamp: new Date().toISOString()
});
