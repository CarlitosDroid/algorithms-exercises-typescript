import { describe, it, expect } from "vitest";
import { removeElement } from "./removeElement.js";

describe("removeElement", () => {
    it("removes 3 from [3,2,2,3] and returns 2", () => {
        const nums = [3, 2, 2, 3];
        const k = removeElement(nums, 3);
        expect(k).toBe(2);
        expect(nums.slice(0, k)).toEqual([2, 2]);
    });

    it("removes 2 from [0,1,2,2,3,0,4,2] and returns 5", () => {
        const nums = [0, 1, 2, 2, 3, 0, 4, 2];
        const k = removeElement(nums, 2);
        expect(k).toBe(5);
        expect(nums.slice(0, k)).toEqual([0, 1, 3, 0, 4]);
    });

    it("returns 0 when all elements equal val", () => {
        const nums = [4, 4, 4];
        const k = removeElement(nums, 4);
        expect(k).toBe(0);
    });

    it("returns nums.length when no element equals val", () => {
        const nums = [1, 2, 3, 4, 5];
        const k = removeElement(nums, 9);
        expect(k).toBe(5);
        expect(nums.slice(0, k)).toEqual([1, 2, 3, 4, 5]);
    });

    it("returns 0 for an empty array", () => {
        const nums: number[] = [];
        const k = removeElement(nums, 1);
        expect(k).toBe(0);
    });

    it("returns 0 for a single element equal to val", () => {
        const nums = [7];
        const k = removeElement(nums, 7);
        expect(k).toBe(0);
    });

    it("returns 1 for a single element not equal to val", () => {
        const nums = [7];
        const k = removeElement(nums, 3);
        expect(k).toBe(1);
        expect(nums.slice(0, k)).toEqual([7]);
    });
});
