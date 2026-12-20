/**
 * @param {number[]} nums
 * @return {number[]}
 */
var runningSum = function(nums) {
    num1= nums[0]
    const arr=[num1,]
    for(let i=1;i<nums.length;i++){
        prevsum=arr[arr.length - 1]
       sum= prevsum+nums[i]

       arr.push(sum)
    }
    return arr
 

};