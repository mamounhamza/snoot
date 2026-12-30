import { DrizzleQueryError } from "drizzle-orm";
import { PgPreparedQuery } from "drizzle-orm/pg-core";

/** What Postgres and PGlite add to an error. All of these can hold what someone typed. */
const PRIVATE_FIELDS = ["detail", "where", "params", "query", "parameters"];

/** Keeps the statement and the reason, and drops the values: they can be notes, emails or login tokens. */
export function withoutValues(error: unknown): unknown {
  if (!(error instanceof DrizzleQueryError)) return error;
  const { cause } = error;
  if (cause && typeof cause === "object") for (const field of PRIVATE_FIELDS) if (field in cause) Reflect.set(cause, field, undefined);
  const safe = new DrizzleQueryError(error.query, [], cause);
  safe.message = `Database query failed: ${cause?.message ?? "unknown reason"}\n${error.query}`;
  safe.stack = `${safe.name}: ${safe.message}`;
  return safe;
}

type Run = (this: unknown, ...input: unknown[]) => Promise<unknown>;
let done = false;

/**
 * Drizzle puts every value of a failed query into its error message, and hosts keep error logs.
 * Every query passes through this one method, so pages, actions and sign-in are all covered.
 */
export function hideValuesInErrors() {
  if (done) return;
  done = true;
  const queries = PgPreparedQuery.prototype as unknown as { queryWithCache: Run };
  const run = queries.queryWithCache;
  queries.queryWithCache = async function (...input) {
    try {
      return await run.apply(this, input);
    } catch (error) {
      throw withoutValues(error);
    }
  };
}
