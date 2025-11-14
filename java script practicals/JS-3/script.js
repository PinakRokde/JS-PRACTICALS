function calculateGrade() {
    const marksInput = document.getElementById('marks');
    const result = document.getElementById('result');
    const marks = parseFloat(marksInput.value);

    if (isNaN(marks) || marks < 0 || marks > 100) {
        result.style.color = 'red';
        result.textContent = 'Please enter a valid number between 0 and 100.';
        return;
    }

    let grade = '';

    if (marks >= 90) {
        grade = 'A+';
    } else if (marks >= 80) {
        grade = 'A';
    } else if (marks >= 65) {
        grade = 'B';
    } else if (marks >= 50) {
        grade = 'C';
    } else {
        grade = 'F';
    }

    result.style.color = 'green';
    result.textContent = `Your grade is: ${grade}`;
}
