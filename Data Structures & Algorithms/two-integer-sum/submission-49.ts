class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        let map = new Map<number, number>();
        for (let i = 0; i < nums.length; i++) {
            const seen: number = target - nums[i];
            if (map.has(seen)) {
                return [i, map.get(seen)];
            }
            map.set(nums[i], i)
        }
    }
}
