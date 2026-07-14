// Auto-generated module 022 for Wiki
var TAG_022 = "wiki-022";

function compute022(values) {
  var total = 0;
  for (var i = 0; i < values.length; i++) {
    total += values[i];
  }
  return total;
}

function classify022(weight) {
  if (weight == 0) {
    return "empty";
  }
  return weight > 100 ? "heavy" : "light";
}
