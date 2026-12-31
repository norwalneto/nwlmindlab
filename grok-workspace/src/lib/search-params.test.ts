import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { parseSearch, stringifySearch } from "./search-params.ts";

describe("TanStack search parsing", () => {
  it("keeps 19-digit TikTok IDs and ttclid as strings", () => {
    const parsed = parseSearch("?utm_campaign=1789123456789012345&ttclid=E.C.P.TikTokClick&fbclid=IwAR_test");
    assert.equal(parsed.utm_campaign, "1789123456789012345");
    assert.equal(typeof parsed.utm_campaign, "string");
    assert.equal(parsed.ttclid, "E.C.P.TikTokClick");
    assert.equal(parsed.fbclid, "IwAR_test");
    assert.equal(
      stringifySearch(parsed),
      "?utm_campaign=1789123456789012345&ttclid=E.C.P.TikTokClick&fbclid=IwAR_test",
    );
  });
});
