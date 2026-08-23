type ApiErrorResponse = {
  error?: {
    message?: string;
  };
};

const apiUrl = import.meta.env.VITE_API_URL;

if (!apiUrl) {
  throw new Error("VITE_API_URL is required.");
}

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);

    this.name = "ApiError";
    this.status = status;
  }
}

export const apiClient = async <T>(
  path: string,
  options?: RequestInit,
): Promise<T> => {
  const response = await fetch(`${apiUrl}${path}`, {
    ...options,

    credentials: "include",

    headers: {
      Accept: "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    let message = "Something went wrong.";

    try {
      const errorResponse = (await response.json()) as ApiErrorResponse;

      if (errorResponse.error?.message) {
        message = errorResponse.error.message;
      }
    } catch {
      // Response did not contain JSON error data.
    }

    throw new ApiError(message, response.status);
  }

  return response.json() as Promise<T>;
};
