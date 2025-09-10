const apiBase = "http://127.0.0.1:8000/api"; // Django backend URL

// Load instructors and populate dropdown and list
async function fetchInstructors() {
    const res = await fetch(`${apiBase}/instructors/`);
    const data = await res.json();
    const list = document.getElementById("instructor-list");
    const select = document.getElementById("course-instructor");
    list.innerHTML = "";
    select.innerHTML = "";
    data.forEach(inst => {
        let li = document.createElement("li");
        li.textContent = inst.name;
        list.appendChild(li);

        let option = document.createElement("option");
        option.value = inst.id;
        option.textContent = inst.name;
        select.appendChild(option);
    });
}

// Load courses and populate list
async function fetchCourses() {
    const res = await fetch(`${apiBase}/courses/`);
    const data = await res.json();
    const list = document.getElementById("course-list");
    list.innerHTML = "";
    data.forEach(course => {
        let li = document.createElement("li");
        li.textContent = `${course.title} (Lessons: ${course.total_lessons})`;
        list.appendChild(li);
    });
}

// Handle instructor form submission
document.getElementById("instructor-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const bio = document.getElementById("bio").value;
    const res = await fetch(`${apiBase}/instructors/`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({name, bio})
    });
    if (res.ok) {
        fetchInstructors();
        e.target.reset();
    }
});

// Handle course form submission
document.getElementById("course-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = document.getElementById("course-title").value;
    const description = document.getElementById("course-desc").value;
    const total_lessons = parseInt(document.getElementById("course-lessons").value) || 0;
    const instructor = document.getElementById("course-instructor").value;
    const res = await fetch(`${apiBase}/courses/`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({title, description, total_lessons, instructor})
    });
    if (res.ok) {
        fetchCourses();
        e.target.reset();
    }
});

// Initial load
fetchInstructors();
fetchCourses();
