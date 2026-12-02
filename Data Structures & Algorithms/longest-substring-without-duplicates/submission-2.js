class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        const chartSet = new Set();
        let l = 0;
        let res = 0;

        for (let i = 0; i < s.length; i++) {
            while (chartSet.has(s[i])) {
                chartSet.delete(s[l])
                l++;
            }
            chartSet.add(s[i]);
            res = Math.max(res, i - l + 1)
        }
        return res
    }
}
