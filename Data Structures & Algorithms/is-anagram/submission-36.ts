class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        let newS = s.split("").sort().join();
        let newT = t.split("").sort().join();
        return newS == newT
    }
}
