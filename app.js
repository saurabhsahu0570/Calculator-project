let inputBox = document.getElementById('inputbox');
let buttons = document.querySelectorAll('button');

let string = '';
const operators= ['%', '/', '*', '+', '-'];
buttons.forEach((element) => {
    element.addEventListener('click', (b) => {
        if (b.target.innerText == '=') {
            string = String(eval(string));
            inputBox.value = string;
        }
        else if (b.target.innerText == 'AC') {
            string = '';
            inputBox.value = string;
        }
        else if (b.target.innerText == 'DEL') {
            string = string.substring(0, string.length - 1);
            inputBox.value = string;
        }
        else if (b.target.id == 'plusMinus') {
            string = String(-eval(string));
            inputBox.value = string;
        }
        else {
    const buttonValue = b.target.innerText;
    const lastChar = string.slice(-1)
    if (operators.includes(buttonValue)) {
        if (string !== '' && !operators.includes(lastChar)) {
            string += buttonValue;
        }
        else if (operators.includes(lastChar)) {
            string = string.slice(0, -1) + buttonValue;
        }
    }
    else {
        string += buttonValue;
    }
    inputBox.value = string;
            
        }
    });
});