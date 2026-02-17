
let display = document.getElementById("display");

let firstNumber = "";
let secondNumber = "";
let operator = "";
let isSecond = false;

function pressNumber(num) {
    if (!isSecond) {
        firstNumber = firstNumber + num;
        display.innerText = firstNumber;
    } else {
        secondNumber = secondNumber + num;
        display.innerText = secondNumber;
    }
}

function pressOperator(op) {
    operator = op;
    display.innerText = operator;
    isSecond = true;
}

function calculate() {
    let num1 = Number(firstNumber);
    let num2 = Number(secondNumber);
    let result = 0;

    if (operator === "+") {
        result = num1 + num2;
    }
    if (operator === "-") {
        result = num1 - num2;
    }
    if (operator === "*") {
        result = num1 * num2;
    }
    if (operator === "/") {
        result = num1 / num2;
    }
    display.innerText = result;

    firstNumber = result;
    secondNumber = "";
    operator = "";
    isSecond = false;
}

function clearDisplay() {
    firstNumber = "";
    secondNumber = "";
    operator = "";
    isSecond = false;
    display.innerText = "";
}