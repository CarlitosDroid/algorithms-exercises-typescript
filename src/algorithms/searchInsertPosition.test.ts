import { describe, it, expect } from "vitest";
import { searchInsert } from "./searchInsertPosition.js";

describe("searchInsert", () => {
  it("returns index when target is found", () => {
    expect(searchInsert([1, 3, 5, 6], 5)).toBe(2);
  });

  it("returns insert position when target is between elements", () => {
    expect(searchInsert([1, 3, 5, 6], 2)).toBe(1);
  });

  it("returns insert position when target is smaller than all elements", () => {
    expect(searchInsert([1, 3, 5, 6], 0)).toBe(0);
  });

  it("returns nums.length when target is greater than all elements", () => {
    expect(searchInsert([1, 3, 5, 6], 7)).toBe(4);
  });

  it("returns 0 when target equals the first element", () => {
    expect(searchInsert([1, 3, 5, 6], 1)).toBe(0);
  });

  it("returns last index when target equals the last element", () => {
    expect(searchInsert([1, 3, 5, 6], 6)).toBe(3);
  });

  it("returns 0 for single-element array when target equals the element", () => {
    expect(searchInsert([1], 1)).toBe(0);
  });

  it("returns 0 for single-element array when target is smaller", () => {
    expect(searchInsert([5], 3)).toBe(0);
  });

  it("returns 1 for single-element array when target is greater", () => {
    expect(searchInsert([5], 7)).toBe(1);
  });
});
