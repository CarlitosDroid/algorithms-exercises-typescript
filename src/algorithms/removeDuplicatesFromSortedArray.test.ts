import { describe, it, expect } from "vitest";
import { removeDuplicates } from "./removeDuplicatesFromSortedArray.js";

describe("removeDuplicates", () => {
    it("removes duplicates from [1,1,2] and returns 2", () => {
        const nums = [1, 1, 2];
        const k = removeDuplicates(nums);
        expect(k).toBe(2);
        expect(nums.slice(0, k)).toEqual([1, 2]);
    });

    it("removes duplicates from [0,0,1,1,1,2,2,3,3,4] and returns 5", () => {
        const nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4];
        const k = removeDuplicates(nums);
        expect(k).toBe(5);
        expect(nums.slice(0, k)).toEqual([0, 1, 2, 3, 4]);
    });

    it("returns 1 for a single-element array", () => {
        const nums = [7];
        const k = removeDuplicates(nums);
        expect(k).toBe(1);
        expect(nums.slice(0, k)).toEqual([7]);
    });

    it("returns length unchanged when there are no duplicates", () => {
        const nums = [1, 2, 3, 4, 5];
        const k = removeDuplicates(nums);
        expect(k).toBe(5);
        expect(nums.slice(0, k)).toEqual([1, 2, 3, 4, 5]);
    });

    it("returns 1 when all elements are the same", () => {
        const nums = [3, 3, 3, 3];
        const k = removeDuplicates(nums);
        expect(k).toBe(1);
        expect(nums.slice(0, k)).toEqual([3]);
    });

    it("handles negative numbers", () => {
        const nums = [-3, -3, -1, 0, 0, 2];
        const k = removeDuplicates(nums);
        expect(k).toBe(4);
        expect(nums.slice(0, k)).toEqual([-3, -1, 0, 2]);
    });
});
