const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn, .operator");

let currentInput = "";
let operator = "";
let previousInput = "";

// Ketika tombol ditekan
buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.dataset.value;

        // Tombol Clear
        if (value === "C") {
            currentInput = "";
            previousInput = "";
            operator = "";
            display.textContent = "0";
            return;
        }

        // Operator
        if (["+", "-", "×", "÷"].includes(value)) {
            if (currentInput === "") return;

            operator = value;
            previousInput = currentInput;
            currentInput = "";
            return;
        }

        // Desimal
        if (value === ".") {
            if (currentInput.includes(".")) return;
            currentInput += value;
            display.textContent = currentInput;
            return;
        }

        // Angka
        if (!isNaN(value)) {
            currentInput += value;
            display.textContent = currentInput;
            return;
        }
    });
});

// Tombol Sama Dengan
document.getElementById("equals").addEventListener("click", () => {
    if (currentInput === "" || previousInput === "" || operator === "") return;

    const a = parseFloat(previousInput);
    const b = parseFloat(currentInput);
    let result = 0;

    switch (operator) {
        case "+": result = a + b; break;
        case "-": result = a - b; break;
        case "×": result = a * b; break;
        case "÷": result = b === 0 ? "Error" : a / b; break;
    }

    display.textContent = result;
    currentInput = result.toString();
    previousInput = "";
    operator = "";
});
