import "@testing-library/jest-dom";
import { randomUUID } from "crypto";

// The test environment doesn't include randomUUID
if (!globalThis.crypto.randomUUID) {
  globalThis.crypto.randomUUID = randomUUID;
}