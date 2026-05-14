// State management using Arrays and Objects
let students = [];

const studentForm = document.getElementById('studentForm');
const studentList = document.getElementById('studentList');

// Regex for Basic Validation
const nameRegex = /^[A-Za-z\s]{2,}$/;

// Event: onsubmit
studentForm.onsubmit = (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const course = document.getElementById('course').value;

    // Validation
    if (!nameRegex.test(name)) {
        alert("Please enter a valid name (letters only, minimum 2 characters).");
        return;
    }

    // Create Student Object
    const newStudent = {
        id: Date.now(),
        name,
        age,
        course
    };

    // Push into Array
    students.push(newStudent);

    // Reset Form
    studentForm.reset();

    // Re-render Students
    renderStudents();
};

// Delete Student
const deleteStudent = (id) => {
    students = students.filter(student => student.id !== id);
    renderStudents();
};

// Render Students
const renderStudents = () => {
    studentList.innerHTML = students.map(student => `
        <tr>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.course}</td>
            <td>
                <button class="delete-btn" onclick="deleteStudent(${student.id})">
                    Delete
                </button>
            </td>
        </tr>
    `).join('');
};