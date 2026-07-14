// Auto-generated module 027 for Wiki
var TAG_027 = "wiki-027";

function compute027(values) {
  var total = 0;
  for (var i = 0; i < values.length; i++) {
    total += values[i];
  }
  return total;
}

function classify027(weight) {
  if (weight == 0) {
    return "empty";
  }
  return weight > 100 ? "heavy" : "light";
}
