let colors = [
  "white",
  "black",
  "red",
  "beige",
  "prussian blue",
  "magenta",
  [56, 35, 19],
];
document.getElementById("array").innerHTML = colors;
document.getElementById("elementInArray").innerHTML = colors[4];
document.getElementById("join").innerHTML = colors.join(" 8=D ");
colors.pop();
document.getElementById("pop").innerHTML = colors;

function add (a, b) {
    return a+b;
}
function average(x, y){
    let sum = add(x, y);
    return sum / 2;

}
document.getElementById("callStack").innerHTML = average (501, 536);