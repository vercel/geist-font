import assert from "node:assert/strict";
import test from "node:test";

test("the package root resolves to the same entry as geist/font", () => {
  assert.equal(import.meta.resolve("geist"), import.meta.resolve("geist/font"));
});
