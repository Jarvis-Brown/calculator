const numberBtn = document.querySelectorAll(".num-btn");

const operatorBtn = document.querySelectorAll(".operator");

const clearBtn = document.getElementById("clear");
const negPlusBtn = document.getElementById("negative-plus");
const equalBtn = document.getElementById("equal");

const problemDisplay = document.getElementById("problem");
const answerDisplay = document.getElementById("answer");

let numberOne = "";
let operator = "";
let numberTwo = "";

const numberPlacement = (clickedNum) => {
    if (operator === "") {
        numberOne += clickedNum;
    } else {
        numberTwo += clickedNum;
    }
    return (problemDisplay.textContent = `${numberOne} ${operator} ${numberTwo}`);
};

numberBtn.forEach((btn) => {
    btn.addEventListener("click", (event) => {
        numberPlacement(event.target.value);
    });
});

operatorBtn.forEach((btn) => {
    btn.addEventListener("click", (event) => {
        const newOperator = event.target.value;

        if (numberOne !== "" && operator !== "" && numberTwo !== "") {
            const result = operate(operator, numberOne, numberTwo);
            numberOne = result;
            numberTwo = "";
            operator = newOperator;
        } else {
            operator = newOperator;
        }
        problemDisplay.textContent = `${numberOne} ${operator} ${numberTwo}`;
    });
});

// create functions for each

/*
Calculator chaining logic:

If the user presses another operator after entering numberOne, operator, and numberTwo:

1. Save the newly clicked operator.
2. Use the old operator to calculate numberOne and numberTwo.
3. Store the result back into numberOne.
4. Clear numberTwo.
5. Replace the old operator with the new operator.
6. Update the display.

*/

const add = (num1, num2) => num1 + num2;
const subtract = (num1, num2) => num1 - num2;
const multiply = (num1, num2) => num1 * num2;
const divide = (num1, num2) => num1 / num2;
const operate = (operator, num1, num2) => {
    num1 = Number(num1);
    num2 = Number(num2);

    if (operator === "+") {
        return add(num1, num2);
    } else if (operator === "-") {
        return subtract(num1, num2);
    } else if (operator === "*") {
        return multiply(num1, num2);
    } else if (operator === "/") {
        return divide(num1, num2);
    }
};

equalBtn.addEventListener("click", (event) => {
    let result;

    if (numberOne !== "" && operator !== "" && numberTwo !== "") {
        if (operator === "+") {
            result = add(Number(numberOne), Number(numberTwo));
            answerDisplay.textContent = result;
        } else if (operator === "-") {
            result = subtract(Number(numberOne), Number(numberTwo));
            answerDisplay.textContent = result;
        } else if (operator === "*") {
            result = multiply(Number(numberOne), Number(numberTwo));
            answerDisplay.textContent = result;
        } else if (operator === "/") {
            result = divide(Number(numberOne), Number(numberTwo));
            answerDisplay.textContent = result;
        }
    }
});

// if there is a result number, create a function that takes the result, adds another operator and

clearBtn.addEventListener("click", () => {
    problemDisplay.textContent = "";
    answerDisplay.textContent = "";
    numberOne = "";
    operator = "";
    numberTwo = "";
});

/*

OLD CODE

numberBtn.forEach((btn) => {
    btn.addEventListener("click", (event) => {
        problemDisplay.textContent += event.target.textContent;
    });
});

operatorBtn.forEach((btn) => {
    btn.addEventListener("click", (event) => {
        operator = event.target.textContent;
    });
});



equalBtn.addEventListener("click", (event) => {
    numberTwo = answerDisplay.textContent;
    let result;

    if (operator === "+") {
        result = add(numberOne, NumberTwo);
    } else if (operator === "-") {
        result = subtract(numberOne, numberTwo);
    } else if (operator.event.target.value === "*") {
        result = multiply(numberOne, numTwo);
    } else if (operator.event.target.value === "/") {
        result = divide(numberOne, numberTwo);
    }

    return result;
});

/*
const operate = (operator, num1, num2) => {
    if 
};
*/
