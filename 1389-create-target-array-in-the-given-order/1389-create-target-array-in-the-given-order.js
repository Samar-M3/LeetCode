/**
 * @param {number[]} nums
 * @param {number[]} index
 * @return {number[]}
 */
var createTargetArray = function(nums, index) {
    target=[]
    for (let i=0;i <nums.length;i++){
        element=nums[i]
        target.splice(index[i],0, element)
    }
    return target
};
