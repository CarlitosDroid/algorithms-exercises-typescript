export function removeElement(nums: number[], val: number): number {

  let idx = 0

  for(let i = 0; i < nums.length; i++) {
    let current = nums[i]
    if (current !== val) {
      nums[idx] = current
      idx++
    }
  }

  return idx

};

// Time Complexity: O(n) - the loop iterates over n elements only once, without any addition loop
// Space Complexity: O(1) - modify nums in-place, no additional structures
