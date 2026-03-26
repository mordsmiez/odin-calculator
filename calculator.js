function addNumbers(a,b) {
    return parseInt(a) + parseInt(b);
}

function subtractNumbers(a,b) {
    return parseInt(a) - parseInt(b);
}

function multiplyNumbers(a,b) {
    return parseInt(a) * parseInt(b);
}

function divideNumbers(a,b) {
        return parseInt(a) / parseInt(b);
}

let firstNumber = "";
let secondNumber = "";
let operator = "";
let result = "";

function operate (a, c, b) {
    if (a != "" && b != "" && c != ""){
        switch(c) {
            case "+":
                result = addNumbers(a, b);
                //display.textContent = result;
                break;
            case "-":
                result = subtractNumbers(a, b);
                //display.textContent = result;
                break;
            case "*":
                result = multiplyNumbers(a,b);
                //display.textContent = result;
                break;
            case "/":
                if (parseInt(b) === 0){
                    clearAll();
                    alert("You should really know better!");
                }
                else {
                    result = divideNumbers(a, b);
                }    
                //display.textContent = result;
                break;
        }
        firstNumber = result;
        operator = "";
        secondNumber = "";
        display.textContent = firstNumber;
    }
    else {
        alert("Please enter two numbers separated by an operator.");
        if (firstNumber === ""){
            clearAll();
        }
    }
}


const display = document.querySelector(".display");

const buttonOne = document.querySelector("#buttonOne");
const buttonTwo = document.querySelector("#buttonTwo");
const buttonThree = document.querySelector("#buttonThree");
const buttonFour = document.querySelector("#buttonFour");
const buttonFive = document.querySelector("#buttonFive");
const buttonSix = document.querySelector("#buttonSix");
const buttonSeven = document.querySelector("#buttonSeven");
const buttonEight = document.querySelector("#buttonEight");
const buttonNine = document.querySelector("#buttonNine");
const buttonZero = document.querySelector("#buttonZero");

const add = document.querySelector("#addition");
const subtract = document.querySelector("#subtract");
const multiply = document.querySelector("#multiply");
const divide = document.querySelector("#divide");

const executor = document.querySelector("#executor");

const resetter = document.querySelector("#resetter");

function changeNumberInput(a) {
    if (operator === "") {
        if (firstNumber === result){
            firstNumber = a;
            display.textContent = firstNumber;
        }
        else {
            firstNumber = firstNumber + String(a);
            display.textContent = firstNumber;
        }    
    }
    else {
        secondNumber = secondNumber + String(a);
        display.textContent = firstNumber + operator + secondNumber;
    }
}

function fillOperator(b) {
    if (firstNumber === ""){
        alert("Please enter a number first!");
    }
    else {
        if (operator === "") {
            operator = operator + b;
            display.textContent = firstNumber + operator;
            }
        else {
            operate(firstNumber, operator, secondNumber);
            operator = b;
            display.textContent = firstNumber + operator;
        }    
    }
}

function clearAll() {
    firstNumber = "";
    operator = "";
    secondNumber = "";
    result = "";
    display.textContent = "";
}

buttonOne.addEventListener("click", (event) => {changeNumberInput(1);
});
buttonTwo.addEventListener("click", (event) => {changeNumberInput(2);
});
buttonThree.addEventListener("click", (event) => {changeNumberInput(3);
});
buttonFour.addEventListener("click", (event) => {changeNumberInput(4);
});
buttonFive.addEventListener("click", (event) => {changeNumberInput(5);
});
buttonSix.addEventListener("click", (event) => {changeNumberInput(6);
});
buttonSeven.addEventListener("click", (event) => {changeNumberInput(7);
});
buttonEight.addEventListener("click", (event) => {changeNumberInput(8);
});
buttonNine.addEventListener("click", (event) => {changeNumberInput(9);
});
buttonZero.addEventListener("click", (event) => {changeNumberInput(0);
});

add.addEventListener("click", (event) => {fillOperator("+");});
subtract.addEventListener("click", (event) => {fillOperator("-");});
multiply.addEventListener("click", (event) => {fillOperator("*");});
divide.addEventListener("click", (event) => {fillOperator("/");});

executor.addEventListener("click", (event) => {operate(firstNumber, operator, secondNumber);});

resetter.addEventListener("click", (event) => {clearAll();});