/**
 * @param {number} n
 * @return {number}
 */
var countTriples = function(n) {
   count=0
   for(let i=1;i<=n;i++){
    for(let j=1;j<=n;j++){
        for(let k=1;k<=n;k++){
            check=i*i+j*j
            if(check===k*k){
                count++
            }
        }
    }
   }
   return count
    
};