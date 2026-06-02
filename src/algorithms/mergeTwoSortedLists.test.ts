import { describe, it, expect } from "vitest";
import { ListNode, mergeTwoLists } from "./mergeTwoSortedLists.js";

function toList(vals: number[]): ListNode | null {
    if (vals.length === 0) return null;
    const head = new ListNode(vals[0]);
    let current = head;
    for (let i = 1; i < vals.length; i++) {
        current.next = new ListNode(vals[i]);
        current = current.next;
    }
    return head;
}

function toArray(node: ListNode | null): number[] {
    const result: number[] = [];
    while (node !== null) {
        result.push(node.val);
        node = node.next;
    }
    return result;
}

describe("mergeTwoLists", () => {
    it("merges two sorted lists of equal length", () => {
        const list1 = toList([1, 3, 5]);
        const list2 = toList([2, 4, 6]);
        expect(toArray(mergeTwoLists(list1, list2))).toEqual([1, 2, 3, 4, 5, 6]);
    });

    it("merges when list1 is shorter", () => {
        const list1 = toList([1, 3]);
        const list2 = toList([2, 4, 6]);
        expect(toArray(mergeTwoLists(list1, list2))).toEqual([1, 2, 3, 4, 6]);
    });

    it("merges when list2 is shorter", () => {
        const list1 = toList([1, 3, 5]);
        const list2 = toList([2, 4]);
        expect(toArray(mergeTwoLists(list1, list2))).toEqual([1, 2, 3, 4, 5]);
    });

    it("returns list2 when list1 is null", () => {
        const list2 = toList([1, 2, 3]);
        expect(toArray(mergeTwoLists(null, list2))).toEqual([1, 2, 3]);
    });

    it("returns list1 when list2 is null", () => {
        const list1 = toList([1, 2, 3]);
        expect(toArray(mergeTwoLists(list1, null))).toEqual([1, 2, 3]);
    });

    it("returns null when both lists are null", () => {
        expect(mergeTwoLists(null, null)).toBeNull();
    });

    it("merges single element lists", () => {
        const list1 = toList([1]);
        const list2 = toList([2]);
        expect(toArray(mergeTwoLists(list1, list2))).toEqual([1, 2]);
    });

    it("merges lists with duplicate values", () => {
        const list1 = toList([1, 1, 3]);
        const list2 = toList([1, 2, 3]);
        expect(toArray(mergeTwoLists(list1, list2))).toEqual([1, 1, 1, 2, 3, 3]);
    });

    it("merges when all elements of list1 are smaller", () => {
        const list1 = toList([1, 2, 3]);
        const list2 = toList([4, 5, 6]);
        expect(toArray(mergeTwoLists(list1, list2))).toEqual([1, 2, 3, 4, 5, 6]);
    });

    it("merges when all elements of list2 are smaller", () => {
        const list1 = toList([4, 5, 6]);
        const list2 = toList([1, 2, 3]);
        expect(toArray(mergeTwoLists(list1, list2))).toEqual([1, 2, 3, 4, 5, 6]);
    });
});
