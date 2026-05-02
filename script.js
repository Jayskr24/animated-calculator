const display = document.getElementById('display');

function appendToDisplay(input) {
    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        // Evaluate the string expression
        display.value = eval(display.value);
        
        // Add a small animation to the display on success
        display.style.transform = "scale(1.05)";
        setTimeout(() => display.style.transform = "scale(1)", 100);
    } catch (error) {
        display.value = "Error";
        setTimeout(clearDisplay, 1500);
    }
}