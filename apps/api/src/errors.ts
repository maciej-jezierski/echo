export type AppErrorCode =
  | "DB_ERROR"
  | "NOT_FOUND"
  | "AUTH_ERROR"
  | "VALIDATION_ERROR"
  | "EXTERNAL_API_ERROR"
  | "INTERNAL_ERROR";

export type AppError = {
  readonly code: AppErrorCode;
  readonly message: string;
  readonly cause?: unknown;
};

export const dbError = (message: string, cause?: unknown): AppError => ({
  code: "DB_ERROR",
  message,
  cause,
});

export const notFoundError = (message: string): AppError => ({
  code: "NOT_FOUND",
  message,
});

export const authError = (message: string): AppError => ({
  code: "AUTH_ERROR",
  message,
});

export const validationError = (message: string, cause?: unknown): AppError => ({
  code: "VALIDATION_ERROR",
  message,
  cause,
});

export const externalApiError = (message: string, cause?: unknown): AppError => ({
  code: "EXTERNAL_API_ERROR",
  message,
  cause,
});

export const internalError = (message: string, cause?: unknown): AppError => ({
  code: "INTERNAL_ERROR",
  message,
  cause,
});
