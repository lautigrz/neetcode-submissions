class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        let output: number[][] = [];
        nums.sort((a, b) => a - b);

        for (let n = 0; n <= nums.length - 3; n++) {
            if (n > 0 && nums[n] === nums[n - 1]) {
                continue;
            }

            let left = n + 1;
            let right = nums.length - 1;

            while (left < right) {
                const suma = nums[n] + nums[left] + nums[right];

                if (suma < 0) {
                    left++;
                } else if (suma > 0) {
                    right--;
                } else if (suma === 0) {
                    output.push([nums[n], nums[left], nums[right]]);
                    left++;
                    right--;
                    while (left < right && nums[left] === nums[left - 1]) {
                        left++;
                    }
                }
            }
        }

        return output;
    }
}
