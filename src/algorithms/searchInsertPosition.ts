export function searchInsert(nums: number[], target: number): number {

  let left = 0
  let right = nums.length - 1

  while (left <= right) {
    const middle = Math.floor((left + right) / 2)
    const current = nums[middle]
    if (current === target) return middle
    if (current < target) left = middle + 1
    if (current > target) right = middle - 1
  }

  return left

}
// Time Complexity: O(log n) - binary search halves the search space on each iteration
// Space Complexity: O(1) - only a fixed number of variables are used
// // Binary search only works on sorted arrays; at each step half the remaining elements are safely discarded


function searchInsert1(nums: number[], target: number): number {

  for (let i = 0; i < nums.length; i++) {
    const current = nums[i]
    if (current === target) return i
    if (current > target) return i
  }

  return nums.length

}

// Time Complexity: O(n)
// Space Complexity: O(1)
