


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

    const sidebar = document.getElementById("sidebar");
    const menuToggle = document.getElementById("menuToggle");

    if (!sidebar || !menuToggle) return;

    // Criar camada de fundo para dispositivos pequenos
    let overlay = document.querySelector(".sidebar-overlay");

    if (!overlay) {
        overlay = document.createElement("div");
        overlay.className = "sidebar-overlay";
        document.body.appendChild(overlay);
    }

    function closeSidebar() {
        sidebar.classList.remove("mobile-open");
        overlay.classList.remove("active");
    }

    menuToggle.addEventListener("click", function () {

        if (window.innerWidth <= 900) {
            sidebar.classList.toggle("mobile-open");
            overlay.classList.toggle("active");
        } else {
            sidebar.classList.toggle("collapsed");
        }

    });

    overlay.addEventListener("click", closeSidebar);

    // Fechar ao selecionar uma opção do menu
    sidebar.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", closeSidebar);
    });

    // Fechar ao aumentar novamente o ecrã
    window.addEventListener("resize", function () {
        if (window.innerWidth > 900) {
            closeSidebar();
        }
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

//Producao 

(function initializeProductionPage() {

    const tableBody = document.getElementById("productionTableBody");

    // Evita executar este código noutras páginas
    if (!tableBody) return;

    const workModal = document.getElementById("workModal");
    const detailsModal = document.getElementById("detailsModal");
    const workForm = document.getElementById("workForm");

    const searchInput = document.getElementById("workSearch");
    const statusFilter = document.getElementById("statusFilter");
    const emptyMessage = document.getElementById("emptyTableMessage");

    let nextWorkNumber = 7;

    // Abrir e fechar modal de novo trabalho
    document.getElementById("openWorkModal").addEventListener("click", () => {
        workModal.classList.add("active");
    });

    function closeWorkModal() {
        workModal.classList.remove("active");
        workForm.reset();
    }

    document.getElementById("closeWorkModal")
        .addEventListener("click", closeWorkModal);

    document.getElementById("cancelWorkModal")
        .addEventListener("click", closeWorkModal);

    // Fechar modal ao clicar no fundo
    workModal.addEventListener("click", event => {
        if (event.target === workModal) closeWorkModal();
    });

    document.getElementById("closeDetailsModal")
        .addEventListener("click", () => {
            detailsModal.classList.remove("active");
        });

    detailsModal.addEventListener("click", event => {
        if (event.target === detailsModal) {
            detailsModal.classList.remove("active");
        }
    });

    
    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

    // Atualizar indicadores
    function updateSummary() {
        const rows = [...tableBody.querySelectorAll("tr")];

        document.getElementById("totalWorks").textContent = rows.length;

        document.getElementById("activeWorks").textContent =
            rows.filter(row => row.dataset.status === "Em produção").length;

        document.getElementById("completedWorks").textContent =
            rows.filter(row => row.dataset.status === "Concluído").length;

        document.getElementById("pendingWorks").textContent =
            rows.filter(row => row.dataset.status === "Pendente").length;
    }

    // Pesquisa e filtro
    function filterWorks() {
        const search = searchInput.value.toLowerCase().trim();
        const status = statusFilter.value;

        let visibleRows = 0;

        tableBody.querySelectorAll("tr").forEach(row => {
            const text = row.textContent.toLowerCase();

            const matchesSearch = text.includes(search);
            const matchesStatus =
                status === "all" || row.dataset.status === status;

            const visible = matchesSearch && matchesStatus;

            row.style.display = visible ? "" : "none";

            if (visible) visibleRows++;
        });

        emptyMessage.style.display =
            visibleRows === 0 ? "block" : "none";
    }

    searchInput.addEventListener("input", filterWorks);
    statusFilter.addEventListener("change", filterWorks);

    // Registar novo trabalho
    workForm.addEventListener("submit", event => {
        event.preventDefault();

        const name = document.getElementById("workName").value.trim();
        const artisan = document.getElementById("workArtisan").value;
        const startDate = document.getElementById("workStartDate").value;

        if (!name || !artisan || !startDate) return;

        const reference = `ACM-${String(nextWorkNumber).padStart(3, "0")}`;
        nextWorkNumber++;

        const [year, month, day] = startDate.split("-");
        const formattedDate = `${day}/${month}/${year}`;

        const row = document.createElement("tr");

        row.dataset.status = "Pendente";

        row.innerHTML = `
            <td class="work-reference">${reference}</td>
            <td>${escapeHTML(name)}</td>
            <td>${escapeHTML(artisan)}</td>
            <td>${formattedDate}</td>
            <td>
                <div class="work-progress">
                    <div class="progress-track">
                        <div class="progress-fill" style="width:0%"></div>
                    </div>
                    <span>0%</span>
                </div>
            </td>
            <td><span class="status-badge pending">Pendente</span></td>
            <td>
                <button class="table-action view-work"
                        data-reference="${reference}"
                        title="Consultar trabalho">
                    <i class="fa-regular fa-eye"></i>
                </button>
            </td>
        `;

        tableBody.prepend(row);

        closeWorkModal();
        updateSummary();
        filterWorks();
    });

    // Consultar detalhes do trabalho
    tableBody.addEventListener("click", event => {

        const button = event.target.closest(".view-work");

        if (!button) return;

        const row = button.closest("tr");

        const reference = row.cells[0].textContent;
        const name = row.cells[1].textContent;
        const artisan = row.cells[2].textContent;
        const date = row.cells[3].textContent;
        const progress = row.cells[4].querySelector("span").textContent;
        const status = row.dataset.status;

        const content = document.getElementById("workDetailsContent");

        content.innerHTML = `
            <p><strong>Referência:</strong> ${escapeHTML(reference)}</p>
            <p><strong>Trabalho:</strong> ${escapeHTML(name)}</p>
            <p><strong>Artesão responsável:</strong> ${escapeHTML(artisan)}</p>
            <p><strong>Data de início:</strong> ${escapeHTML(date)}</p>
            <p><strong>Estado:</strong> ${escapeHTML(status)}</p>

            <h3>Progresso da produção</h3>
            <div class="detail-progress">
                <div style="width:${parseInt(progress, 10)}%"></div>
            </div>
            <p>${escapeHTML(progress)} concluído</p>

            <h3>Etapas do trabalho</h3>
            <ul>
                <li>Preparação do material</li>
                <li>Processamento e fabrico</li>
                <li>Acabamento</li>
                <li>Verificação final</li>
            </ul>

            <p><em>Detalhes demonstrativos. O registo real das etapas
            será desenvolvido nas funcionalidades seguintes.</em></p>
        `;

        detailsModal.classList.add("active");
    });

    updateSummary();

})();


