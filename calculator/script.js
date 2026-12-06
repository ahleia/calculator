// NAME: Sittie Aliyah P. Pandita
// SECTION: FVGW1

const display = document.getElementById("display");
const buttons = document.querySelector(".buttons");

let currentInput = "0";
let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;
let errorState = false;

function updateDisplay() {
    display.textContent = currentInput;
}

function inputNumber(number) {
    if (errorState) {
        clearCalculator();
    }

    if (waitingForSecondNumber) {
        currentInput = number;
        waitingForSecondNumber = false;
    } else if (currentInput === "0") {
        currentInput = number;
    } else if (currentInput.length < 15) {
        currentInput += number;
    }

    updateDisplay();
}

function inputDecimal() {
    if (errorState) {
        clearCalculator();
    }

    if (waitingForSecondNumber) {
        currentInput = "0";
        waitingForSecondNumber = false;
    }

    if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}

function chooseOperator(nextOperator) {
    if (errorState) {
        return;
    }

    const inputValue = Number(currentInput);

    if (operator !== null && !waitingForSecondNumber) {
        const result = calculate(
            firstNumber,
            inputValue,
            operator
        );

        if (result === null) {
            showError();
            return;
        }

        currentInput = String(result);
        firstNumber = result;
        updateDisplay();
    } else {
        firstNumber = inputValue;
    }

    operator = nextOperator;
    waitingForSecondNumber = true;
}

function calculate(first, second, operation) {
    let result;

    if (operation === "+") {
        result = first + second;
    } else if (operation === "-") {
        result = first - second;
    } else if (operation === "*") {
        result = first * second;
    } else if (operation === "/") {
        if (second === 0) {
            return null;
        }

        result = first / second;
    } else {
        return null;
    }

    if (!Number.isFinite(result)) {
        return null;
    }

    return Number(result.toPrecision(12));
}

function showResult() {
    if (
        operator === null ||
        firstNumber === null ||
        waitingForSecondNumber ||
        errorState
    ) {
        return;
    }

    const secondNumber = Number(currentInput);

    const result = calculate(
        firstNumber,
        secondNumber,
        operator
    );

    if (result === null) {
        showError();
        return;
    }

    currentInput = String(result);
    firstNumber = null;
    operator = null;
    waitingForSecondNumber = true;

    updateDisplay();
}

function showError() {
    currentInput = "Error";
    firstNumber = null;
    operator = null;
    waitingForSecondNumber = false;
    errorState = true;

    updateDisplay();
}

function clearCalculator() {
    currentInput = "0";
    firstNumber = null;
    operator = null;
    waitingForSecondNumber = false;
    errorState = false;

    updateDisplay();
}

buttons.addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    if (button.dataset.number !== undefined) {
        inputNumber(button.dataset.number);
    } else if (button.dataset.operator !== undefined) {
        chooseOperator(button.dataset.operator);
    } else if (button.dataset.action === "decimal") {
        inputDecimal();
    } else if (button.dataset.action === "clear") {
        clearCalculator();
    } else if (button.dataset.action === "equals") {
        showResult();
    }
});