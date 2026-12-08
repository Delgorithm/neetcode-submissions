class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const map = new Map<string, string[]>();
        for (const str of strs) {
            const current = [...str].sort().join("");
            const mapArray = map.get(current);
            mapArray
                ? mapArray.push(str)
                :map.set(current, [str]);
        }
        const result = Array.from(map.values());
        return result;
    }
}
