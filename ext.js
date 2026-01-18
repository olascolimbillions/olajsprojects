function addInput(inputValue) {
  console.log(inputValue);
  document.getElementById("display").value += inputValue;
}

function clearAll() {
  display.value = "";
}
function calculate() {
  document.getElementById("display").value = eval(display.value);
}