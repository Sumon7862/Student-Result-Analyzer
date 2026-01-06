function analyzeResult() {

    let studentName = document.getElementById("studentName").value;
    let marksInput = document.getElementById("marks").value;

    if (studentName === "" || marksInput === "") {
        alert("Please fill all fields");
        return;
    }

    // Convert marks to array
    let marks = marksInput.split(",").map(Number);

    // Calculate total & average
    let total = 0;
    for (let i = 0; i < marks.length; i++) {
        total += marks[i];
    }

    let average = total / marks.length;

    // Grade logic
    let grade, gradeClass;
    if (average >= 80) {
        grade = "Excellent";
        gradeClass = "highlight";
    } else if (average >= 60) {
        grade = "Good";
        gradeClass = "info";
    } else if (average >= 40) {
        grade = "Pass";
        gradeClass = "warning";
    } else {
        grade = "Fail";
        gradeClass = "fail";
    }

    // Highest mark function
    function findHighestMark(arr) {
        let highest = arr[0];
        for (let i = 1; i < arr.length; i++) {
            if (arr[i] > highest) {
                highest = arr[i];
            }
        }
        return highest;
    }

    let highestMark = findHighestMark(marks);

    // Count vowels in name
    let vowels = "aeiouAEIOU";
    let vowelCount = 0;

    for (let ch of studentName) {
        if (vowels.includes(ch)) {
            vowelCount++;
        }
    }

    // Output
    document.getElementById("result").innerHTML = `
        <div class="result-item">
            <div>Student Name</div>
            <span class="info">${studentName}</span>
        </div>

        <div class="result-item">
            <div>Total Marks</div>
            <span>${total}</span>
        </div>

        <div class="result-item">
            <div>Average Marks</div>
            <span>${average.toFixed(2)}</span>
        </div>

        <div class="result-item">
            <div>Highest Mark</div>
            <span>${highestMark}</span>
        </div>

        <div class="result-item">
            <div>Grade Result</div>
            <span class="${gradeClass}">${grade}</span>
        </div>

        <div class="result-item">
            <div>Vowels in Name</div>
            <span>${vowelCount}</span>
        </div>
    `;
}
