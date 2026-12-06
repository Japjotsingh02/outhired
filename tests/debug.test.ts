import "./helpers/testEnv";
import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { debug } from "@/server/debug";
import { debug as debugClient } from "@/lib/debugClient";

const env = process.env as Record<string, string | undefined>;
const saved = { NODE_ENV: env.NODE_ENV, DEBUG_LOGS: env.DEBUG_LOGS };
const realLog = console.log;
let lines: unknown[][];

beforeEach(() => {
  lines = [];
  console.log = (...args: unknown[]) => void lines.push(args);
  delete env.DEBUG_LOGS;
});

afterEach(() => {
  console.log = realLog;
  for (const [key, value] of Object.entries(saved)) {
    if (value === undefined) delete env[key];
    else env[key] = value;
  }
});

test("debug logs with a [debug] prefix in development", () => {
  env.NODE_ENV = "development";
  debug("parse-job url", "https://example.com", 3);
  assert.deepEqual(lines, [["[debug] parse-job url", "https://example.com", 3]]);
});

test("debug is silent in production", () => {
  env.NODE_ENV = "production";
  debug("needs AI", true);
  assert.equal(lines.length, 0);
});

test("debug logs in production when DEBUG_LOGS is true", () => {
  env.NODE_ENV = "production";
  env.DEBUG_LOGS = "true";
  debug("needs AI", true);
  assert.deepEqual(lines, [["[debug] needs AI", true]]);
});

test("DEBUG_LOGS other than true does not turn production logging on", () => {
  env.NODE_ENV = "production";
  env.DEBUG_LOGS = "1";
  debug("needs AI", true);
  assert.equal(lines.length, 0);
});

test("the browser logger logs outside production and is silent in production", () => {
  env.NODE_ENV = "development";
  debugClient("ui state", 1);
  assert.deepEqual(lines, [["[debug] ui state", 1]]);
  lines.length = 0;
  env.NODE_ENV = "production";
  env.DEBUG_LOGS = "true"; // the browser logger ignores it
  debugClient("ui state", 1);
  assert.equal(lines.length, 0);
});
