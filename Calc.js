let theDisplay = document.querySelector(".display");
let numbersButtons = document.querySelectorAll(".btns-number");
let operatorButtons = document.querySelectorAll(".btns-operator");
let clearButton = document.querySelector("#btns-clear");
let equalButton = document.querySelector("#btns-equals")

let num1 = "";
let operator = "";
let num2 = "";
let justCalculated = false;

//When numbers are clicked
numbersButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        if (justCalculated && operator === "") { //what does this do? resets input 4+4; 3+3
            num1 = "";
            num2 = ""; 
            justCalculated = false;
        }

        if(operator === "") {
            num1 += e.target.textContent;
            theDisplay.value = num1
        }
        else {
            num2 += e.target.textContent;
            theDisplay.value = num2
        }
    })
})

//When operators are clicked
operatorButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        if (num1 === "") {
            return;
        }
        if (operator !== "" && num2 !== "") {
            num1 = operate(num1, num2, operator).toString();
            num2 = "";
            theDisplay.value = num1;
        }
        operator = e.target.textContent;
        theDisplay.value = operator;
        //justCalculated = false;
    })
})

//when equal button is clicked
equalButton.addEventListener("click", () => {
    if (num1 === "" || num2 === "" || operator === "") {
        return //guards against invalid input
    }

    let result = operate(num1, num2, operator);
    theDisplay.value = result;
    num1 = result.toString();
    num2 = "";
    operator = "";
    justCalculated = true;
})

//When clear is clicked
clearButton.addEventListener("click", (e) => {
    num1 = "";
    num2 = "";
    operator = ""
    theDisplay.value = ""
})

function add(num1,num2) {
    return num1 + num2;
}
function subtract(num1,num2) {
    return num1 - num2;
}
function multiply(num1,num2) {
    return num1 * num2;
}
function divide(num1,num2) {
    return num1 / num2;
}

function operate(num1,num2, operator) {
    let n1 = parseFloat(num1);
    let n2 = parseFloat(num2);

    if(operator === '+') {
        return add(n1, n2);
    }
    else if(operator === "-") {
        return subtract(n1, n2);
    }
    else if(operator === "*") {
        return multiply(n1, n2);
    }
    else if(operator === "/") {
        if (n1 === 0 || n2 === 0) {
            return "Nice Try!";
        } else {
            return roundResult(divide(n1, n2));
        }
    }
    else {
        return "Enter the correct operator!"
    }
}

function roundResult(number) {
    return Math.round(number*1000) / 1000
}