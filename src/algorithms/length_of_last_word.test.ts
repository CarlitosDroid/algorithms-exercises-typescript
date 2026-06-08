import { describe, it, expect } from "vitest";
import { lengthOfLastWord } from "./length_of_last_word.js";

describe("lengthOfLastWord", () => {
  it("returns length of last word in 'Hello World'", () => {
    expect(lengthOfLastWord("Hello World")).toBe(5);
  });

  it("returns length of last word with trailing spaces '   fly me   to   the moon  '", () => {
    expect(lengthOfLastWord("   fly me   to   the moon  ")).toBe(4);
  });

  it("returns length of last word in 'luffy is still joyboy'", () => {
    expect(lengthOfLastWord("luffy is still joyboy")).toBe(6);
  });

  it("returns 1 for single character 'a'", () => {
    expect(lengthOfLastWord("a")).toBe(1);
  });

  it("returns 1 when last word has trailing space 'a '", () => {
    expect(lengthOfLastWord("a ")).toBe(1);
  });

  it("returns length of last word in 'Today is a nice day'", () => {
    expect(lengthOfLastWord("Today is a nice day")).toBe(3);
  });
});
