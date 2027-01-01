/**
 * @param {number[]} nums
 * @return {number[]}
 */
var buildArray = function(nums) {
    ans=[]
    for(let i=0;i<nums.length;i++){
        digit=nums[nums[i]]
        ans.push(digit)
    }
    return ans
};