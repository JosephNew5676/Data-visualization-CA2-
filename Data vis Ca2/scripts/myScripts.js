const backToTop = document.querySelector("#backToTop");

        // Show or hide the button based on the scroll position
        function updateBackToTop() {
            if (window.scrollY > 300) {
                backToTop.classList.remove("d-none");
            } else {
                backToTop.classList.add("d-none");
            }
        }

        // Check the scroll position whenever the user scrolls
        window.addEventListener("scroll", function () {
            updateBackToTop();
        });

        // Check the initial scroll position when the page loads
        updateBackToTop();



// Get the button and icon
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

// Get saved theme or default to light
let currentTheme = localStorage.getItem("theme") || "light";

// Apply the saved theme
document.documentElement.setAttribute("data-bs-theme", currentTheme);

// Update button appearance
function updateThemeButton() {

    if (currentTheme === "dark") {

        themeIcon.className = "bi bi-sun-fill";
        themeToggle.innerHTML =
            '<i class="bi bi-sun-fill" id="themeIcon"></i> Light Mode';

    } else {

        themeToggle.innerHTML =
            '<i class="bi bi-moon-fill" id="themeIcon"></i> Dark Mode';

    }

}

// Run when the page loads
updateThemeButton();

// Change theme when clicked
themeToggle.addEventListener("click", function() {

    if (currentTheme === "light") {
        currentTheme = "dark";
    } else {
        currentTheme = "light";
    }

    // Apply theme
    document.documentElement.setAttribute(
        "data-bs-theme", currentTheme
    );

    // Save preference
    localStorage.setItem("theme", currentTheme);

    // Update button
    updateThemeButton();

});


// Get HTML elements
const fileInput = document.getElementById("fileInput");
const readFileButton = document.getElementById("readFileButton");
const fileContents = document.getElementById("fileContents");

// Read file when button is clicked
readFileButton.addEventListener("click", function() {

    // Get selected file
    const file = fileInput.files[0];

    // Check if a file was selected
    if (!file) {

        fileContents.textContent = "Please select a file first.";
        return;

    }

    // Create a FileReader
    const reader = new FileReader();

    // Read file contents
    reader.onload = function(event) {

        fileContents.textContent = event.target.result;

    };

    // Handle errors
    reader.onerror = function() {

        fileContents.textContent = "Error reading file.";

    };

    // Read as text
    reader.readAsText(file);

});


