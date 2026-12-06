/** Settings read from environment variables, with the same defaults as the Rust service. */
export const config = {
  port: Number(process.env.PORT) || 3002,
  appVersion: process.env.APP_VERSION || "0.1.0",
  // URL of the AI service used to generate descriptions and images
  aiServiceUrl: (process.env.AI_SERVICE_URL || "http://127.0.0.1:5001").replace(
    /\/+$/,
    "",
  ),
  // Timeout for calls to the AI service (milliseconds)
  aiTimeoutMs: 165_000,
};
