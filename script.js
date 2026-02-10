document.getElementById('power').addEventListener("click", power_on);

let sum = 0;
let display_situation = 0;
let operation_situation = 0;
let decimal_situation = 0;

let prev_op;

let current = "";

function animate_display (output, power) {
    let display = document.getElementById('display');
    if (power) {
        output.opacity = 1;
        display_situation = 1;
        display.style.backgroundColor = "rgba(39, 34, 34, 0.777)";
    }
    else {
        output.opacity = 0;
        display_situation = 0;
        display.style.backgroundColor = "rgb(39, 34, 34)";
    }
}

function power_on () {
    let output = document.getElementById('output');
    clear_fields();
    if (output.style.opacity == "0") return animate_display(output.style, 1);
    else animate_display(output.style, 0);
    output.innerHTML = sum;
    sum = 0;
}

function operators_functions (op) {
    let output = document.getElementById('output');
    if (sum == 0) {
        if (op == "=") {
            output.innerHTML = current;
            return;
        }
        sum = parseFloat(current);
        current = 0;
        clear_fields();
        operation_situation = 1;
        prev_op = op;
        return;
    }
    if (current == 0 && op != '=') {
        output.innerHTML = '\0';
        prev_op = op;
        return;
    }

    switch (op) {
        case '+':
            sum += parseFloat(current);
            prev_op = op;
            decimal_situation = 0;
            break;
        case '-':
            sum -= parseFloat(current);
            decimal_situation = 0;
            prev_op = op;
            break;
        case '*':
            sum *= parseFloat(current);
            prev_op = op;
            decimal_situation = 0;
            break;
        case '/':
            sum /= parseFloat(current).toFixed(2);
            prev_op = op;
            decimal_situation = 0;
            break;
        case '=':
            if (operation_situation && current != 0) operators_functions(prev_op);
            sum !== Math.floor(sum) ? decimal_situation = 1 : decimal_situation = 0;

            sum !== Math.floor(sum) ? sum.toFixed(2) : sum;
            
            decimal_situation = 0;
            output.innerHTML = sum !== Math.floor(sum) ? sum.toFixed(2) : sum;
            return;
    }
    clear_fields();
}

function display (num) {
    let output = document.getElementById('output');
    if (display_situation == 0) return;
    let count = 1;

    console.log("Decimal Situation: " + decimal_situation);

    if (num == -1) {
        output.innerHTML += "00";
        current *= 100;
    } else {
        output.innerHTML += num;
        console.log("Output:" + output.innerHTML);
        if (decimal_situation) {
            num /= 10;
            
            let count = 0;
            while (current !== Math.floor(current)) {
                current *= 10;
                count++;
            }

            current = current + parseFloat(num);

            while (count != 0) {
                current /= 10;
                count--;
            }
        } else {
            current = (current * 10) + parseFloat(num);
        }
        console.log("New Current: " + current);
    }
    console.log(current);

}

function clear_fields () {
    let output = document.getElementById('output');
    output.innerHTML = "";
    current = 0;
    decimal_situation = 0;
}

function clear_once () {
    let output = document.getElementById('output');
    let new_output = output.innerHTML.slice(0, -1);
    output.innerHTML = new_output;
    current = Math.floor(current / 10);
}

function reset_fields () {
    let output = document.getElementById('output');
    output.innerHTML = "";
    sum = 0;
    current = 0;
}

function dot_activator () {
    console.log("DECIMAL IS " + decimal_situation);
    if (decimal_situation) return;
    let output = document.getElementById('output');
    if (current == 0) output.innerHTML += "0";
    output.innerHTML += ".";
    decimal_situation = 1;
}