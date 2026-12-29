/**
 * @param {number[]} gain
 * @return {number}
 */
var largestAltitude = function(gain) {
    up=0
    result=[0]
    for(let i=0;i<gain.length;i++){
        
        up=up+gain[i]
        result.push(up)
        
    }
    highest=Math.max(...result)
    return highest
};