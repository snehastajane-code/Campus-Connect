
const API = "/api";

// POST API - Register student
document.getElementById("studentForm")
.addEventListener("submit", async function(event) {

    event.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        course: document.getElementById("course").value
    };

    try {
        const response = await fetch(API + "/students", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

        const result = await response.json();

        document.getElementById("message").textContent =
            result.message;

        if (response.ok) {
            this.reset();
            getStudents();
        }

    } catch (error) {
        document.getElementById("message").textContent =
            "Server connection failed";
    }
});


// GET API - Display students
async function getStudents() {

    const response = await fetch(API + "/students");
    const students = await response.json();

    const list = document.getElementById("studentList");

    list.innerHTML = "";

    students.forEach(student => {

        list.innerHTML += `
            <div class="item">
                <h3>${student.name}</h3>
                <p>Email: ${student.email}</p>
                <p>Course: ${student.course}</p>

                <button onclick="deleteStudent(${student.id})">
                    Delete
                </button>
            </div>
        `;

    });
}


// GET API - Display notices
async function getNotices() {

    const response = await fetch(API + "/notices");
    const notices = await response.json();

    const list = document.getElementById("noticeList");

    list.innerHTML = "";

    notices.forEach(notice => {

        list.innerHTML += `
            <div class="item">
                <h3>${notice.title}</h3>
                <p>${notice.description}</p>
            </div>
        `;

    });
}


// DELETE API - Delete student
async function deleteStudent(id) {

    const response = await fetch(API + "/students/" + id, {
        method: "DELETE"
    });

    const result = await response.json();

    alert(result.message);

    getStudents();
}
