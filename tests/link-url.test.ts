import { describe, expect, it } from "vitest";
import { isSafeInteractionHref } from "../src/link-url";

describe("isSafeInteractionHref", () => {
  it.each([
    { description: "rejects an empty URL", href: "", expected: false },
    {
      description: "rejects whitespace-only input",
      href: " \t\r\n",
      expected: false,
    },
    {
      description: "trims surrounding whitespace",
      href: "  https://example.com/path  ",
      expected: true,
    },
    {
      description: "removes control characters before checking the scheme",
      href: "java\u0000script:alert(1)",
      expected: false,
    },
    {
      description: "removes control characters from allowed URLs",
      href: "https://exa\u007fmple.com",
      expected: true,
    },
    {
      description: "rejects javascript URLs regardless of scheme casing",
      href: "JaVaScRiPt:alert(1)",
      expected: false,
    },
    {
      description: "rejects data URLs regardless of scheme casing",
      href: "DaTa:text/html,example",
      expected: false,
    },
    {
      description: "rejects vbscript URLs regardless of scheme casing",
      href: "VBsCrIpT:alert(1)",
      expected: false,
    },
    {
      description: "allows HTTP and HTTPS URLs",
      href: "https://example.com",
      expected: true,
    },
    {
      description: "allows mailto URLs",
      href: "mailto:user@example.com",
      expected: true,
    },
    {
      description: "allows relative and fragment URLs",
      href: "/docs#section",
      expected: true,
    },
  ])("$description", ({ href, expected }) => {
    expect(isSafeInteractionHref(href)).toBe(expected);
  });
});
