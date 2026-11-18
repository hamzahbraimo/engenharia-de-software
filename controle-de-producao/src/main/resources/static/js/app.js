


document.addEventListener("DOMContentLoaded", () => {
    console.log("ACME Production Control initialized.");

    initializeCurrentYear();
});

function initializeCurrentYear() {
    const elements = document.querySelectorAll(
        "[data-current-year]"
    );

    elements.forEach(element => {
        element.textContent = new Date().getFullYear();
    });
}