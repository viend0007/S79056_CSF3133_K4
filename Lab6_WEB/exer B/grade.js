
// ==========================================
// ERROR IDENTIFICATION (Original grade.js)
// ==========================================

// Error 1 (Line 5): Used assignment (=) instead of comparison (===).
// Error 2 (Line 9): Used isNan() instead of isNaN().
// Error 3 (Line 14): Used && instead of || for mark validation.
// Error 4 (Line 28): Used getElementByID() instead of getElementById().
// Error 5 (Line 30): Used style.colour instead of style.color.
// Error 6 (Line 34): Function name showTable() did not match
//                    the HTML onclick="showtable()" capitalization.
// Error 7 (Line 38): Loop started at 1 instead of 0,
//                    causing the first grade to be skipped.
// Error 8 (Line 42): Used innerHtml instead of innerHTML.
// Error 9 (grade.html, Line 9): Form submission did not use
//                               return checkMark() to prevent page refresh.
// Error 10 (grade.html, Line 18): tableContainer div was not closed.


// ==========================================
// FUNCTION 1: CHECK MARK
// ==========================================

function checkMark() {

    // Get student name and mark
    let name = document.forms["gradeForm"]["name"].value.trim();

    let markInput = document.forms["gradeForm"]["mark"].value.trim();

    // Check empty name
    if (name === "") {
        alert("Name must be filled out.");
        return false;
    }

    // Check empty mark
    if (markInput === "") {
        alert("Mark field cannot be empty.");
        return false;
    }

    // Check whether mark is numeric
    if (isNaN(markInput)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    // Convert mark into a number
    let mark = Number(markInput);

    // Check mark range
    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

    // Determine student grade
    let grade;

    if (mark >= 80) {
        grade = "A";

    } else if (mark >= 65) {
        grade = "B";

    } else if (mark >= 50) {
        grade = "C";

    } else {
        grade = "F";
    }

    // Display student result
    document.getElementById("result").innerHTML =
        name + " got grade " + grade;

    // Change result colour according to grade
    if (grade === "A" || grade === "B") {

        document.getElementById("result").style.color = "green";

    } else if (grade === "C") {

        document.getElementById("result").style.color = "orange";

    } else {

        document.getElementById("result").style.color = "red";
    }

    // Display date and time
    document.getElementById("checkDate").innerHTML =
        "Checked on: " + new Date();

    return false;
}


// ==========================================
// FUNCTION 2: SHOW GRADE TABLE
// ==========================================

function showTable() {

    // Grade and mark range arrays
    let grades = ["A", "B", "C", "F"];

    let ranges = ["80-100", "65-79", "50-64", "0-49"];

    // Create table heading
    let tableHTML = "<table>";

    tableHTML +=
        "<tr><th>Grade</th><th>Mark Range</th></tr>";

    // Display all grades using for loop
    for (let i = 0; i < grades.length; i++) {

        tableHTML +=
            "<tr>" +
            "<td>" + grades[i] + "</td>" +
            "<td>" + ranges[i] + "</td>" +
            "</tr>";
    }

    // Close table
    tableHTML += "</table>";

    // Display table in HTML
    document.getElementById("tableContainer").innerHTML =
        tableHTML;
}


// ==========================================
// FUNCTION 3: RANDOM MARK
// ==========================================

function randomMark() {

    // Generate random whole number from 0 to 100
    let randomNumber = Math.floor(Math.random() * 101);

    // Put random number into mark input
    document.getElementById("mark").value = randomNumber;
}
