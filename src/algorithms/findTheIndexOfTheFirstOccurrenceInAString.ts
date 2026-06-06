export function strStr(haystack: string, needle: string): number {

  if (needle.length > haystack.length) return -1

  let idx = 0

  while (idx + needle.length <= haystack.length) {

    const substr = haystack.substring(idx, idx + needle.length)
    if (substr === needle) return idx

    idx++
  }

  return -1

}
