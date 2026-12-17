const leapYears = function(year) {
    //Leap Years:
    //  -divisible by 4
    //  -if divisible by 100 NOT leap year
    //  -if divisible by 400 IS leap year
    
    return isLeapYear = 
        year % 400 === 0 
        ? true
        : year % 100 === 0 
        ? false
        : year % 4 === 0
        ? true
        : false;
};

// Do not edit below this line
module.exports = leapYears;
