import { describe, it, expect } from "vitest";
import { strStr } from "./findTheIndexOfTheFirstOccurrenceInAString.js";

describe("strStr", () => {
    it("returns 0 when needle is at the beginning", () => {
        expect(strStr("sadbutsad", "sad")).toBe(0);
    });

    it("returns -1 when needle is not in haystack", () => {
        expect(strStr("leetcode", "leeto")).toBe(-1);
    });

    it("returns correct index when needle is in the middle", () => {
        expect(strStr("hello", "ll")).toBe(2);
    });

    it("returns 0 when haystack and needle are equal", () => {
        expect(strStr("abc", "abc")).toBe(0);
    });

    it("returns -1 when needle is longer than haystack", () => {
        expect(strStr("a", "aaaa")).toBe(-1);
    });

    it("returns index when needle appears multiple times", () => {
        expect(strStr("mississippi", "issi")).toBe(1);
    });

    it("returns index of first occurrence only", () => {
        expect(strStr("sadbutsad", "sad")).toBe(0);
    });

    it("returns 0 when both are single equal characters", () => {
        expect(strStr("a", "a")).toBe(0);
    });
});
