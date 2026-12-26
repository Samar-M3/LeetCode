/**
 * @param {number[]} nums
 * @param {number} n
 * @return {number[]}
 */
var shuffle = function(nums, n) {
    target=[]
    for(let i =0;i <n; i++){
        target.push(nums[i])
        target.push(nums[n+i])
    }
    return target

};