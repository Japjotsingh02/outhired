/**
 * Debug logging for browser code (and code shared with the browser). Never imports server/.
 * Prints only outside production. For server files use server/debug.ts instead.
 */
export function debug(label: string, ...values: unknown[]): void {
  if (process.env.NODE_ENV === "production") return;
  // eslint-disable-next-line no-console
  console.log(`[debug] ${label}`, ...values);
}
