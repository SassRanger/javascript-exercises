const sumAll = function(x,y) {
    if(!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || y < 0){
        return 'ERROR'
    }

    let largest_num = 0
    let smallest_num = 0
    let result = 0
    if(x > y)
    {
        largest_num = x
        smallest_num = y
    }
    else
    {
        largest_num = y
        smallest_num = x
    }

    for(let i = smallest_num; i <= smallest_num + (largest_num - smallest_num); i++)
    {
        result+=i
    }

    return result
};

// Do not edit below this line
module.exports = sumAll;
