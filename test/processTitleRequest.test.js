import assert from "node:assert/strict";
import test from "node:test";
import processTitleRequest from "../helpers/processTitleRequest.js";

test("rejects duplicate title requests and accepts changed requests", () => {
  const request = {
    title: "test-title-request",
    kingdom: "test-kingdom",
    x: 1,
    y: 2,
    isLostKingdom: false,
  };

  assert.equal(processTitleRequest(request), true);
  assert.equal(processTitleRequest({ ...request }), false);
  assert.equal(processTitleRequest({ ...request, x: 3 }), true);
});
