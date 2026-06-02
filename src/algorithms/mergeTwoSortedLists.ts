
export class ListNode {
  val: number
  next: ListNode | null
  constructor(val?: number, next?: ListNode | null) {
    this.val = (val === undefined ? 0 : val)
    this.next = (next === undefined ? null : next)
  }
}


export function mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode | null {

  const dummy = new ListNode()
  let current = dummy

  while (list1 !== null && list2 !== null) {
    if (list1.val <= list2.val) {
      current.next = new ListNode(list1.val)
      list1 = list1.next
    } else {
      current.next = new ListNode(list2.val)
      list2 = list2.next
    }
    current = current.next
  }

  current.next = (list1 === null) ? list2 : list1

  return dummy.next

};

// Time Complexity: O(min(n, m)) - the loop stops when the shorter list is exhausted; the tail is attached in O(1) via pointer
// Space Complexity: O(min(n, m)) - one new node is created per loop iteration; the remaining nodes from the longer list are reused via pointer
