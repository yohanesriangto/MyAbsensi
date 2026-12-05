import axios from "axios";

import type { ApiErrorResponse } from "../types";

export function getErrorMessage(
  error: unknown,
  fallbackMessage = "Something went wrong",
): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const response = error.response;

    if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
      return "Request timed out. Please try again.";
    }

    if (!response) {
      return "Unable to connect to the server. Please check your connection.";
    }

    const message = response.data?.message;

    if (Array.isArray(message) && message.length) {
      return message.join(", ");
    }

    if (typeof message === "string" && message.trim()) {
      return message;
    }

    switch (response.status) {
      case 400:
        return "Invalid request data.";

      case 401:
        return "Authentication failed or session expired.";

      case 403:
        return "You do not have permission to perform this action.";

      case 404:
        return "The requested resource was not found.";

      case 409:
        return "The request conflicts with existing data.";

      case 413:
        return "The uploaded file is too large.";

      case 500:
        return "An internal server error occurred.";

      case 503:
        return "The service is temporarily unavailable.";

      case 504:
        return "The server took too long to respond.";

      default:
        return fallbackMessage;
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallbackMessage;
}

export function getErrorStatus(error: unknown): number | undefined {
  if (axios.isAxiosError(error)) {
    return error.response?.status;
  }

  return undefined;
}
