/**
 * @param {number[][]} accounts
 * @return {number}
 */
var maximumWealth = function(accounts) {
    maxwealth=0
    for(let i=0;i<accounts.length;i++){
        element=accounts[i]
         sum = element.reduce((total, current) => 
        total + current, 0
        );
        if(sum>maxwealth){
            maxwealth=sum 
        }
    }
    return maxwealth
    
};