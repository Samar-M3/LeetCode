/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var truncateSentence = function(s, k) {
    result=[]
    words=s.split(" ")
    for(let i=0;i<k;i++){
        result.push(words[i])
    }
    
    return result.join(" ")
    
};