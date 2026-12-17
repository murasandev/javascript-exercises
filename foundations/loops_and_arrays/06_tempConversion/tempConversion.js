const convertToCelsius = function(temp) {
  // F to C = (x - 32) * 5/9 C
  return temp = Math.round((temp - 32) * 5/9 * 10) / 10;
};

const convertToFahrenheit = function(temp) {
  // C to F = (x * 9/5 + 32) F
  return temp = Math.round((temp * 9/5 + 32) * 10) /  10;
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
