const sumAll = function(min, max) {
    let arr = [];
    if(min < 0 || max < 0 || !Number.isInteger(min) || !Number.isInteger(max)) return "ERROR";
    if(min > max){
        let tempVal = min;
        min = max;
        max = tempVal;
    }
    for(let i = min; i < max + 1; i++){
        arr.push(i);
    }
    return arr.reduce((acc, cur) => acc + cur, 0);
};

// Do not edit below this line
module.exports = sumAll;
