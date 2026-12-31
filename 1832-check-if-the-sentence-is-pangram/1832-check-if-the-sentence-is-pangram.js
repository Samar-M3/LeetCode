/**
 * @param {string} sentence
 * @return {boolean}
 */
var checkIfPangram = function(sentence) {
    alphabets = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]
    
    for(i=0;i<alphabets.length;i++){
        check=sentence.includes(alphabets[i])
        if(check==false){
            return false
        } 
    }
    return true

    
};