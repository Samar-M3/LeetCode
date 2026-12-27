/**
 * @param {number[]} candies
 * @param {number} extraCandies
 * @return {boolean[]}
 */
var kidsWithCandies = function(candies, extraCandies) {
    let result=[]
    highest=Math.max(...candies)
    for (let i=0; i<candies.length;i++){
        each_child=candies[i]+extraCandies
        
        if(each_child>=highest){
            result.push(true)
        }else{
            result.push(false)
        }

    }
    return result 
    
};