/**
 * @param {string} command
 * @return {string}
 */
var interpret = function(command) {
    let result=""
    for(i=0;i<command.length;i++){
        if(command[i]=="G"){
            result+="G"
        }else if(command.substring(i,i+2)=="()"){
            result+="o"
        }else if(command.substring(i,i+4)=="(al)"){
            result+="al"
        }
    }
    return result

    
};