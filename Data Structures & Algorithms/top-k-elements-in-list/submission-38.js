class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let freqMap = new Map();

        for (let num of nums) {
            freqMap.set(num, (freqMap.get(num) || 0) + 1);
        }

        let freqArr = Array.from(freqMap);

        freqArr.sort((a, b) => b[1] - a[1]);

        let topKElements = [];

        for (let i = 0; i < k; i++) {
            topKElements.push(freqArr[i][0]);
        }
        return topKElements;   
    }
}
