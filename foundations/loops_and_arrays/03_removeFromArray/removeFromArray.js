const removeFromArray = function(arr, ...items_to_remove) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        if (!items_to_remove.includes(arr[i])) { //includes loops through the items to remove array
            result.push(arr[i]);
        }
    }
    return result;
};

// Do not edit below this line
module.exports = removeFromArray;
