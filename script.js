// ========================================
// CONSTRUCTION WORK MANAGEMENT SYSTEM
// JavaScript
// ========================================


// 1. NOTIFICATION BUTTON
// ========================================

const notification = document.querySelector(".notification");

notification.addEventListener("click", function () {

    alert(
        "🔔 Notifications\n\n" +
        "1. Material delivery scheduled at 2:00 PM.\n" +
        "2. Safety inspection due today.\n" +
        "3. New worker assigned to Green Valley Residence."
    );

});


// 2. TASK COMPLETION
// ========================================

const taskChecks = document.querySelectorAll(".task-check");

taskChecks.forEach(function (check) {

    check.addEventListener("click", function () {

        if (check.classList.contains("completed-check")) {

            check.classList.remove("completed-check");
            check.innerHTML = "";

        } else {

            check.classList.add("completed-check");
            check.innerHTML = "✓";

        }

    });

});


// 3. SEARCH PROJECTS
// ========================================

const searchInput = document.querySelector(".search input");

searchInput.addEventListener("keyup", function () {

    const searchText = searchInput.value.toLowerCase();

    const projects = document.querySelectorAll(".project");

    projects.forEach(function (project) {

        const projectText =
            project.innerText.toLowerCase();

        if (projectText.includes(searchText)) {

            project.style.display = "block";

        } else {

            project.style.display = "none";

        }

    });

});


// 4. ADD TASK BUTTON
// ========================================

const addButton = document.querySelector(".add-btn");

addButton.addEventListener("click", function () {

    const taskName = prompt("Enter the new task:");

    if (taskName !== null && taskName.trim() !== "") {

        alert(
            "✅ Task Added Successfully!\n\n" +
            "Task: " + taskName
        );

    }

});


// 5. VIEW ALL BUTTONS
// ========================================

const viewButtons = document.querySelectorAll(".view-btn");

viewButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        alert(
            "This module will display complete records " +
            "when the database is connected."
        );

    });

});


// 6. SIDEBAR NAVIGATION
// ========================================

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// 7. LOGOUT
// ========================================

const logout = document.querySelector(".logout");

logout.addEventListener("click", function (event) {

    event.preventDefault();

    const confirmLogout =
        confirm("Are you sure you want to logout?");

    if (confirmLogout) {

        alert("You have been logged out.");

    }

});


// 8. WELCOME MESSAGE
// ========================================

window.addEventListener("load", function () {

    console.log(
        "Construction Work Management System loaded successfully."
    );

});