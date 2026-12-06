import "server-only";

/**
 * Debug logging for the server. Prints only outside production, or in production when
 * DEBUG_LOGS=true (a temporary switch). Read on every call so it can be changed without a rebuild.
 * Use console.warn / console.error for things that must always be logged.
 */
export function debug(label: string, ...values: unknown[]): void {
  if (process.env.NODE_ENV === "production" && process.env.DEBUG_LOGS !== "true") return;
  // eslint-disable-next-line no-console
  console.log(`[debug] ${label}`, ...values);
}
