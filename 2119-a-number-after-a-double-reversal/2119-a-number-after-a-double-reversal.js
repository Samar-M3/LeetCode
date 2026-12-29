/**
 * @param {number} num
 * @return {boolean}
 */
var isSameAfterReversals = function(num) {
    reverse1=Number(num.toString().split('').reverse().join(''))
    reverse2=Number(reverse1.toString().split('').reverse().join(''))
    if (reverse2==num){
        return true
    }else{
        return false
    }

};