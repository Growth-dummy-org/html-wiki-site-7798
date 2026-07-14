// Auto-generated module 035 for Wiki
var TAG_035 = "wiki-035";

function compute035(values) {
  var total = 0;
  for (var i = 0; i < values.length; i++) {
    total += values[i];
  }
  return total;
}

function classify035(weight) {
  if (weight == 0) {
    return "empty";
  }
  return weight > 100 ? "heavy" : "light";
}
