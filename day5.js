let students = JSON.parse(localStorage.getItem("students")) || [];

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");

// Display students
function displayStudents() {
    table.innerHTML = "";

    students.forEach((student, index) => {
        table.innerHTML += `
        <tr>
            <td>${student.name}</td>
            <td>${student.roll}</td>
            <td>${student.course}</td>
            <td>
                <button onclick="editStudent(${index})">Edit</button>
                <button onclick="deleteStudent(${index})">Delete</button>
            </td>
        </tr>
        `;
    });
}

// Add / Update student
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const roll = document.getElementById("roll").value;
    const course = document.getElementById("course").value;
    const index = document.getElementById("studentIndex").value;

    if (index === "") {
        // CREATE
        students.push({ name, roll, course });
    } else {
        // UPDATE
        students[index] = { name, roll, course };
        document.getElementById("studentIndex").value = "";
    }

    localStorage.setItem("students", JSON.stringify(students));
    form.reset();
    displayStudents();
});

// Edit student
function editStudent(index) {
    document.getElementById("name").value = students[index].name;
    document.getElementById("roll").value = students[index].roll;
    document.getElementById("course").value = students[index].course;
    document.getElementById("studentIndex").value = index;
}

// Delete student
function deleteStudent(index) {
    if (confirm("Are you sure?")) {
        students.splice(index, 1);
        localStorage.setItem("students", JSON.stringify(students));
        displayStudents();
    }
}

// Load data on page load
displayStudents();
