class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        const txt = s.toLowerCase().replace(/[^a-z0-9]/g, "");

        let left = 0;
        let right = txt.length - 1;

        while (left < right) {
            if (txt[left] === txt[right]) {
                left++;
                right--;
            } else {
                return false;
            }
        }

        return true;
    }
}
