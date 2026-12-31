/**
 * @param {string} s
 * @return {string}
 */
var sortSentence = function(s) {
    result=[]
    sent=s.split(" ")
    
    for(i=0;i<sent.length;i++){
        index=sent[i].slice(-1)
        word=sent[i].slice(0,-1)
        result[index - 1] = word;
    }
    return result.join(" ")
};