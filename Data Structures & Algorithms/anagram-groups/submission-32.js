class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const res = {};

        for (let s of strs) {
            const newS = s.split('').sort().join('');
            if (!res[newS]) {
                res[newS] = [];
            }
            res[newS].push(s);
        }
        return Object.values(res);
    }
}
