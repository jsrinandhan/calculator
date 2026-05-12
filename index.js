var x, y, op, res;
let isOper = false;
let display = document.getElementById("display");
function addToDisplay(value){
    display.value += value;
}
function clearDisplay(){
    display.value = "";
}
function operate(operator){
    op = operator;
    x = parseFloat(display.value);
    isOper = true;
    display.value="";
}
function calculate(){
    y = parseFloat(display.value);
    if (isOper && !isNaN(x) && !isNaN(y)) {
        switch (op) {
            case "+":
                res = x + y;
                break;
            case "-":
                res = x - y;
                break;
            case "*":
                res = x * y;
                break;
            case "/":
                res = x / y;
                break;
            case "%":
                res = x % y;
                break;
        }
        display.value = res;
        isOper = false;
    }
    else{
        display.value = "Error";
    }
}