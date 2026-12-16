const removeFromArray = function(arr, ...remove) {
    let newArr = [];
    arr.forEach(item => {
        if(!remove.includes(item)){
            newArr.push(item);
        }
    });
    return newArr;
};
// Do not edit below this line
module.exports = removeFromArray;
