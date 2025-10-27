// Q3

function greetUser() {
    const userName = prompt("Please enter your name:");
    if (userName) {
        alert("Hello, " + userName + "! Welcome to the program.");
    } else {
        alert("Hello there! You didn't enter a name.");
    }
}

greetUser();

// 4. 

function displayMultiplicationTable() {
    
    let input = prompt("Enter a number to see its multiplication table:");
    let number = parseInt(input);

    if (isNaN(number)) {
        number = 5;
        document.write(`<h2>Displaying the Multiplication Table for the default number: ${number}</h2>`);
    } else {
        document.write(`<h2>Displaying the Multiplication Table for: ${number}</h2>`);
    }
    document.write("<table border='1'>");
    for (let i = 1; i <= 10; i++) {
        const result = number * i;
        document.write(`
            <tr>
                <td>${number}</td>
                <td>x</td>
                <td>${i}</td>
                <td>=</td>
                <td>${result}</td>
            </tr>
        `);
    }
    document.write("</table>");
    }
    displayMultiplicationTable();