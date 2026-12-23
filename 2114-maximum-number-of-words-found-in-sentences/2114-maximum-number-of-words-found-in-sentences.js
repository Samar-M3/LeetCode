/**
 * @param {string[]} sentences
 * @return {number}
 */
var mostWordsFound = function(sentences) {
    count=0
    for(let i=0;i<sentences.length;i++){
        sent=sentences[i]
        word=sent.split(" ") 
        if(word.length>count){
            count=word.length
        }
    }
    return count 
    
};