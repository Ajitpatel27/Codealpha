"use strict";

// Addition
function add() {
    const a = Number(document.getElementById("num1").value);
    const b = Number(document.getElementById("num2").value);
    document.getElementById("result").textContent = "Result: " + (a + b);
}

// Subtraction
function subtract() {
    const a = Number(document.getElementById("num1").value);
    const b = Number(document.getElementById("num2").value);
    document.getElementById("result").textContent = "Result: " + (a - b);
}

// Multiplication
function multiply() {
    const a = Number(document.getElementById("num1").value);
    const b = Number(document.getElementById("num2").value);
    document.getElementById("result").textContent = "Result: " + (a * b);
}

// Division
function divide() {
    const a = Number(document.getElementById("num1").value);
    const b = Number(document.getElementById("num2").value);
    if (b === 0) {
        document.getElementById("result").textContent = "Error: Division by zero!";
    } else {
        document.getElementById("result").textContent = "Result: " + (a / b);
    }
}
// Even/Odd Check
function checkEvenOdd() {
            let a = Number(document.getElementById("num1").value);
            if (a % 2 === 0) {
                document.getElementById("result").innerHTML = a + " is Even";
            } else {
                document.getElementById("result").innerHTML = a + " is Odd";
            }
}