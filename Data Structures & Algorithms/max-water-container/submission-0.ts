class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let maxArea = 0;

        let left = 0;
        let right = heights.length - 1;

        while (left < right) {
            const ancho = right - left;
            const alto = Math.min(heights[left], heights[right]);
            const total = ancho * alto;

            if (total > maxArea) {
                maxArea = total;
            }

            if (heights[left] < heights[right]) {
                left++;
            } else {
                right--;
            }
        }

        return maxArea;
    }
}
