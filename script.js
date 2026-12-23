
const students = {
    "101": {
        name: "Lokesh",
        course: "B.Tech ECE",
        year: "3rd Year",
        marks: {
            "DSP": 85,
            "VLSI": 78,
            "Microwave": 90,
            "Communication": 82,
            "Electronics": 88
        }
    },

    "102": {
        name: "Rahul",
        course: "B.Tech ECE",
        year: "3rd Year",
        marks: {
            "DSP": 65,
            "VLSI": 72,
            "Microwave": 80,
            "Communication": 75,
            "Electronics": 68
        }
    }
};

let currentResult = "";

function checkResult() {
    const hallTicket = document
        .getElementById("hallTicket").value.trim();

    const resultDiv = document.getElementById("result");

    if (!hallTicket) {
        resultDiv.innerHTML = "Please enter Hall Ticket Number";
        return;
    }

    const student = students[hallTicket];

    if (!student) {
        resultDiv.innerHTML = "Student record not found!";
        return;
    }

    const subjects = Object.entries(student.marks);

    const total = subjects.reduce(
        (sum, subject) => sum + subject[1], 0
    );

    const maxMarks = subjects.length * 100;
    const percentage = (total / maxMarks) * 100;

    const passed = subjects.every(
        subject => subject[1] >= 35
    );

    const status = passed ? "PASS" : "FAIL";

    currentResult = `
STUDENT RESULT

Name: ${student.name}
Hall Ticket: ${hallTicket}
Course: ${student.course}
Year: ${student.year}

${subjects.map(([name, marks]) =>
    `${name}: ${marks}/100`
).join("\n")}

Total: ${total}/${maxMarks}
Percentage: ${percentage.toFixed(2)}%
Result: ${status}
`;

    resultDiv.innerHTML = `
        <div class="result-card">
            <h3>Student Details</h3>
            <p><b>Name:</b> ${student.name}</p>
            <p><b>Hall Ticket:</b> ${hallTicket}</p>
            <p><b>Course:</b> ${student.course}</p>
            <p><b>Year:</b> ${student.year}</p>

            <h3>Subject Marks</h3>
            ${subjects.map(([name, marks]) => `
                <p>${name}: ${marks}/100</p>
            `).join("")}

            <hr>
            <p><b>Total:</b> ${total}/${maxMarks}</p>
            <p><b>Percentage:</b> ${percentage.toFixed(2)}%</p>
            <p class="${passed ? "pass" : "fail"}">
                Result: ${status}
            </p>

            <button class="download-btn"
                onclick="downloadResult()">
                Download Result
            </button>
        </div>
    `;
}

function downloadResult() {
    if (!currentResult) return;

    const blob = new Blob([currentResult], {
        type: "text/plain"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Student-Result.txt";
    link.click();

    URL.revokeObjectURL(url);
}
