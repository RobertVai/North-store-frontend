const proxyPathParameter = "_northApiPath";

const requestHeadersToRemove = ["connection", "content-length", "host"];

const responseHeadersToRemove = [
  "connection",
  "content-encoding",
  "content-length",
  "transfer-encoding",
];

const getRailwayBackendOrigin = () => {
  const backendUrlValue = process.env.RAILWAY_BACKEND_URL;

  if (!backendUrlValue) {
    throw new Error("RAILWAY_BACKEND_URL is required.");
  }

  const backendUrl = new URL(backendUrlValue);

  if (
    backendUrl.protocol !== "https:" ||
    backendUrl.username ||
    backendUrl.password ||
    backendUrl.pathname !== "/" ||
    backendUrl.search ||
    backendUrl.hash
  ) {
    throw new Error("RAILWAY_BACKEND_URL must be an HTTPS origin.");
  }

  return backendUrl.origin;
};

const createErrorResponse = (message: string, status: number) =>
  Response.json(
    {
      error: {
        message,
      },
    },
    {
      status,
    },
  );

const proxyRequest = async (request: Request) => {
  try {
    const requestUrl = new URL(request.url);
    const apiPath = requestUrl.searchParams.get(proxyPathParameter);

    if (!apiPath) {
      return createErrorResponse("API route not found.", 404);
    }

    requestUrl.searchParams.delete(proxyPathParameter);

    const encodedApiPath = apiPath
      .split("/")
      .filter(Boolean)
      .map(encodeURIComponent)
      .join("/");
    const backendUrl = new URL(
      `/api/${encodedApiPath}${requestUrl.search}`,
      getRailwayBackendOrigin(),
    );
    const headers = new Headers(request.headers);

    for (const headerName of requestHeadersToRemove) {
      headers.delete(headerName);
    }

    const body =
      request.method === "GET" || request.method === "HEAD"
        ? undefined
        : await request.arrayBuffer();

    const upstreamResponse = await fetch(backendUrl, {
      method: request.method,
      headers,
      body,
      redirect: "manual",
    });

    const responseHeaders = new Headers(upstreamResponse.headers);

    for (const headerName of responseHeadersToRemove) {
      responseHeaders.delete(headerName);
    }

    return new Response(upstreamResponse.body, {
      status: upstreamResponse.status,
      statusText: upstreamResponse.statusText,
      headers: responseHeaders,
    });
  } catch (error) {
    const errorName = error instanceof Error ? error.name : "UnknownError";

    console.error(`API proxy request failed: ${errorName}.`);

    return createErrorResponse(
      "The store service is temporarily unavailable.",
      502,
    );
  }
};

export default {
  fetch: proxyRequest,
};
