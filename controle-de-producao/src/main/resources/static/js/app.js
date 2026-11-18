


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


//LOGIN 


const togglePassword = document.getElementById("togglePassword");

if (togglePassword) {
    togglePassword.addEventListener("click", function () {
        const passwordInput = document.getElementById("password");
        const icon = this.querySelector("i");

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            icon.classList.replace("fa-eye", "fa-eye-slash");
        } else {
            passwordInput.type = "password";
            icon.classList.replace("fa-eye-slash", "fa-eye");
        }
    });
}


const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const message = document.getElementById("loginMessage");

        message.className = "login-message-box";

        if (!email || !password) {
            message.textContent = "Preencha todos os campos.";
            message.classList.add("error");
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            message.textContent = "Introduza um endereço de email válido.";
            message.classList.add("error");
            return;
        }

        message.textContent = "Login bem-sucedido!";
        message.classList.add("success");

        setTimeout(function () {
            window.location.href = "/";
        }, 1000);
    });
}

//DashBoard
const dashboardDate = document.getElementById("dashboardDate");

if (dashboardDate) {
    const today = new Date();

    dashboardDate.textContent = today.toLocaleDateString("pt-PT", {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric"
    });
}

