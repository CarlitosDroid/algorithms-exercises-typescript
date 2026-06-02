export function removeDuplicates(nums: number[]): number {


  let idx = 0

  for (let index = 0; index < nums.length; index++) {
    const nextIndex = index + 1

    if (nextIndex < nums.length && nums[index] !== nums[nextIndex]) {
      idx++
      nums[idx] = nums[nextIndex]
    }
  }

  return idx + 1

};

// Time Complexity: O(n) - the loop iterates once over all n elements
// Space Complexity: O(1) - the array is modified in-place, no extra data structure is used
