// 1. Select 'message' and change its text
function changeText() {
    document.getElementById("message").innerHTML = "The text has been changed!";
}

// 2. Select 'title' and change its color to red or blue
function changeColor(color) {
    document.getElementById("title").style.color = color;
}

// 3. Select 'date' and display current date and time
function showDateTime() {
    const now = new Date();
    document.getElementById("date").innerHTML = now.toString();
}

// 4. Read 'num1' and 'num2' and display their sum
function calculateSum() {
    let n1 = parseFloat(document.getElementById("num1").value) || 0;
    let n2 = parseFloat(document.getElementById("num2").value) || 0;
    let sum = n1 + n2;
    document.getElementById("result").innerHTML = "Sum: " + sum;
}

// 5. Select 'box' and change its background color
function changeBoxColor() {
    document.getElementById("box").style.backgroundColor = "yellow";
}