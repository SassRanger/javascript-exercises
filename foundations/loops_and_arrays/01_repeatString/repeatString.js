const repeatString = function(name, num) {
    if(num < 0)
        return "ERROR"
    let i = 0
    let final_name = ""
    while(i < num)
    {
        final_name+=name
        i++
    }
    
    return final_name
};

// Do not edit below this line
module.exports = repeatString;
