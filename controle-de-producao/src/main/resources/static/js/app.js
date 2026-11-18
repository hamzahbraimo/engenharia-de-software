


// document.addEventListener("DOMContentLoaded", () => {
//     console.log("ACME Production Control initialized.");

//     initializeCurrentYear();
// });

// function initializeCurrentYear() {
//     const elements = document.querySelectorAll(
//         "[data-current-year]"
//     );

//     elements.forEach(element => {
//         element.textContent = new Date().getFullYear();
//     });
// }


document.addEventListener("DOMContentLoaded", () => {

    initializeCurrentYear();
    initializeCurrentDate();
    initializeSidebar();

});



function initializeCurrentYear() {

    const elements = document.querySelectorAll(
        "[data-current-year]"
    );

    elements.forEach(element => {
        element.textContent = new Date().getFullYear();
    });

}


function initializeCurrentDate() {

    const dateElement = document.getElementById("currentDate");

    if (!dateElement) return;

    dateElement.textContent = new Intl.DateTimeFormat(
        "pt-PT",
        {
            day: "2-digit",
            month: "long",
            year: "numeric"
        }
    ).format(new Date());

}



function initializeSidebar() {

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");

    if (!menuToggle || !sidebar) return;

    menuToggle.addEventListener("click", () => {

        sidebar.classList.toggle("collapsed");

    });

}
