export function lengthOfLastWord(s: string): number {

  let start = 0
  let end = 0

  for (let i = 0; i < s.length; i++) {
    const current = s.charAt(i)
    const next = (i + 1 < s.length) ? s.charAt(i + 1) : " "
    if (current === " " && next !== " ") {
      start = i + 1
    }

    if (current !== " " && next === " ") {
      end = i + 1
    }
  }

  return s.substring(start, end).length
};
// Time complexity: O(n)
// Space complexity: O(1)

function lengthOfLastWord1(s: string): number {

  const words = s.trim().split(/\s+/)
  const lastWord = words[words.length - 1]
  return lastWord.length

};
// Time complexity: O(n)
// Space complexity: O(n)
