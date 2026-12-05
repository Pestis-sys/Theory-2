import { createElement } from "react";
import "@testing-library/jest-dom/vitest";
import { afterAll, afterEach, beforeAll, vi } from "vitest";
import { server } from "@/test/msw/server";

// Replace next/image with a plain <img> so components render in tests
vi.mock("next/image", () => ({
  default: ({ alt, src, unoptimized, ...props }) => {
    const resolvedSrc = typeof src === "string" ? src : src?.src || "";
    return createElement("img", { alt, src: resolvedSrc, ...props });
  },
}));

// Start the fake server before the tests and fail on any request nobody handled
beforeAll(() => {
  server.listen({ onUnhandledRequest: "error" });
});

// Clear any handlers a test added so tests don't affect each other
afterEach(() => {
  server.resetHandlers();
});

// Shut the fake server down when the tests are finished
afterAll(() => {
  server.close();
});