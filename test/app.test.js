const test = require("node:test");
const assert = require("node:assert/strict");
const { ZONES, bytesToSize, isSupportedFile } = require("../app.js");

test("safe area stays inside the 1080x1920 canvas", () => {
  assert.ok(ZONES.safe.x >= 0 && ZONES.safe.y >= 0);
  assert.ok(ZONES.safe.x + ZONES.safe.width <= ZONES.width);
  assert.ok(ZONES.safe.y + ZONES.safe.height <= ZONES.height);
});

test("danger zones cover the top, right controls and bottom copy area", () => {
  assert.equal(ZONES.top.y, 0);
  assert.equal(ZONES.right.x + ZONES.right.width, ZONES.width);
  assert.equal(ZONES.bottom.y + ZONES.bottom.height, ZONES.height);
});

test("formats byte sizes for the file summary", () => {
  assert.equal(bytesToSize(0), "0 B");
  assert.equal(bytesToSize(1024), "1.0 KB");
  assert.equal(bytesToSize(5 * 1024 * 1024), "5.0 MB");
});

test("accepts supported image and video MIME types only", () => {
  assert.equal(isSupportedFile({ type: "image/png" }), true);
  assert.equal(isSupportedFile({ type: "video/mp4" }), true);
  assert.equal(isSupportedFile({ type: "image/gif" }), false);
  assert.equal(isSupportedFile({ type: "application/pdf" }), false);
});
