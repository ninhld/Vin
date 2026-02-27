import { defineMiddleware } from "astro:middleware";

/**
 * Allowed origins for cross-origin API requests (Capacitor mobile apps).
 * - https://localhost  — Android (androidScheme: "https")
 * - capacitor://localhost — iOS default
 */
const CAPACITOR_ORIGINS = new Set([
  "https://localhost",
  "capacitor://localhost",
]);

/**
 * Headers the Capacitor client may send (from api.js _getHeaders).
 */
const ALLOWED_HEADERS = [
  "Content-Type",
  "Accept",
  "Authorization",
  "x-vin-code",
  "x-player-identifier",
  "x-service-name",
  "x-app-version",
  "x-device-platform",
  "x-device-family",
  "x-device-os-version",
  "x-device-locale",
  "x-timezone",
  "x-device-identifier",
].join(", ");

export const onRequest = defineMiddleware(async ({ request }, next) => {
  const url = new URL(request.url);

  // Only apply CORS to /api/* routes
  if (!url.pathname.startsWith("/api/")) {
    return next();
  }

  const origin = request.headers.get("Origin");
  const isCapacitor = origin && CAPACITOR_ORIGINS.has(origin);

  // Handle preflight OPTIONS requests
  if (request.method === "OPTIONS" && isCapacitor) {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": origin,
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": ALLOWED_HEADERS,
        "Access-Control-Allow-Credentials": "true",
        "Access-Control-Max-Age": "86400",
      },
    });
  }

  const response = await next();

  // Add CORS headers to API responses for Capacitor origins
  if (isCapacitor) {
    response.headers.set("Access-Control-Allow-Origin", origin);
    response.headers.set("Access-Control-Allow-Credentials", "true");
  }

  return response;
});
