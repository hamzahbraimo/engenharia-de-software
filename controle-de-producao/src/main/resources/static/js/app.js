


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


/* ==========================================
   ETAPA 6 - MATERIAIS
========================================== */

(function () {
    const table = document.getElementById("materialsTableBody");

    if (!table) return;

    let materials = [
        {id: 1, name: "Chapa de aço", unit: "Kg", quantity: 250, minimum: 50, price: 180},
        {id: 2, name: "Parafusos industriais", unit: "Unidade", quantity: 35, minimum: 50, price: 12},
        {id: 3, name: "Tubos metálicos", unit: "Metro", quantity: 120, minimum: 30, price: 450},
        {id: 4, name: "Discos de corte", unit: "Unidade", quantity: 0, minimum: 20, price: 95},
        {id: 5, name: "Varetas de soldadura", unit: "Kg", quantity: 18, minimum: 10, price: 320}
    ];

    const $ = id => document.getElementById(id);

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, c => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;",
            '"': "&quot;", "'": "&#39;"
        })[c]);
    }

    function status(material) {
        if (material.quantity <= 0) return "out";
        if (material.quantity <= material.minimum) return "low";
        return "available";
    }

    function render() {
        const search = $("materialSearch").value.toLowerCase();
        const filter = $("materialFilter").value;

        const filtered = materials.filter(m => {
            const reference = `MAT-${String(m.id).padStart(3, "0")}`;

            return (
                (m.name.toLowerCase().includes(search) ||
                 reference.toLowerCase().includes(search)) &&
                (filter === "all" || status(m) === filter)
            );
        });

        table.innerHTML = filtered.map(m => {
            const state = status(m);
            const label = {
                available: "Disponível",
                low: "Stock baixo",
                out: "Sem stock"
            }[state];

            return `
                <tr>
                    <td>MAT-${String(m.id).padStart(3, "0")}</td>
                    <td>${escapeHTML(m.name)}</td>
                    <td>${escapeHTML(m.unit)}</td>
                    <td>${m.quantity}</td>
                    <td>${m.minimum}</td>
                    <td>${m.price.toLocaleString("pt-MZ")} MZN</td>
                    <td><span class="materials-status status-${state}">${label}</span></td>
                    <td>
                        <button class="materials-table-action"
                                data-stock="${m.id}"
                                title="Adicionar stock">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join("");

        $("materialsEmpty").hidden = filtered.length > 0;

        $("totalMaterials").textContent = materials.length;
        $("availableMaterials").textContent =
            materials.filter(m => status(m) === "available").length;
        $("lowMaterials").textContent =
            materials.filter(m => status(m) === "low").length;
        $("outMaterials").textContent =
            materials.filter(m => status(m) === "out").length;
    }

    function openModal(id) {
        $(id).classList.add("modal-visible");
    }

    function closeModal(id) {
        $(id).classList.remove("modal-visible");
    }

    $("addMaterialBtn").addEventListener("click", () => {
        openModal("materialModal");
    });

    document.querySelectorAll("[data-close]").forEach(button => {
        button.addEventListener("click", () => closeModal(button.dataset.close));
    });

    ["materialModal", "stockModal"].forEach(id => {
        $(id).addEventListener("click", event => {
            if (event.target.id === id) closeModal(id);
        });
    });

    $("materialForm").addEventListener("submit", event => {
        event.preventDefault();

        const name = $("materialName").value.trim();
        const quantity = Number($("materialQuantity").value);
        const minimum = Number($("materialMinimum").value);
        const price = Number($("materialPrice").value);

        if (!name || quantity < 0 || minimum < 0 || price < 0) {
            alert("Verifique os dados introduzidos.");
            return;
        }

        materials.push({
            id: Math.max(0, ...materials.map(m => m.id)) + 1,
            name,
            unit: $("materialUnit").value,
            quantity,
            minimum,
            price
        });

        event.target.reset();
        closeModal("materialModal");
        render();
    });

    table.addEventListener("click", event => {
        const button = event.target.closest("[data-stock]");
        if (!button) return;

        const material = materials.find(m => m.id === Number(button.dataset.stock));

        if (!material) return;

        $("stockMaterialId").value = material.id;
        $("stockMaterialName").textContent = material.name;
        $("stockPrice").value = material.price;

        openModal("stockModal");
    });

    $("stockForm").addEventListener("submit", event => {
        event.preventDefault();

        const material = materials.find(
            m => m.id === Number($("stockMaterialId").value)
        );

        const quantity = Number($("stockQuantity").value);
        const price = Number($("stockPrice").value);

        if (!material || quantity <= 0 || price < 0) {
            alert("Introduza valores válidos.");
            return;
        }

        material.quantity += quantity;
        material.price = price;

        event.target.reset();
        closeModal("stockModal");
        render();
    });

    $("materialSearch").addEventListener("input", render);
    $("materialFilter").addEventListener("change", render);

    render();
})();


/* ==========================================
   ETAPA 6 - TURNOS
========================================== */

(function () {
    const table = document.getElementById("shiftsTableBody");

    if (!table) return;

    let shifts = [
        {id: 1, name: "Turno da manhã", start: "07:00", end: "15:00", responsible: "Carlos Mucavele", date: "2026-11-18", status: "Em andamento"},
        {id: 2, name: "Turno da tarde", start: "15:00", end: "23:00", responsible: "Ana Cossa", date: "2026-11-18", status: "Planeado"},
        {id: 3, name: "Turno da noite", start: "23:00", end: "07:00", responsible: "José Matola", date: "2026-11-17", status: "Concluído"},
        {id: 4, name: "Turno especial", start: "08:00", end: "12:00", responsible: "Pedro Nhantumbo", date: "2026-11-19", status: "Planeado"}
    ];

    const $ = id => document.getElementById(id);

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, c => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;",
            '"': "&quot;", "'": "&#39;"
        })[c]);
    }

    function render() {
        const search = $("shiftSearch").value.toLowerCase();
        const filter = $("shiftFilter").value;

        const filtered = shifts.filter(s => {
            const reference = `TUR-${String(s.id).padStart(3, "0")}`;

            return (
                (s.name.toLowerCase().includes(search) ||
                 s.responsible.toLowerCase().includes(search) ||
                 reference.toLowerCase().includes(search)) &&
                (filter === "all" || s.status === filter)
            );
        });

        table.innerHTML = filtered.map(s => {
            const stateClass = {
                "Planeado": "planned",
                "Em andamento": "active",
                "Concluído": "completed"
            }[s.status];

            const date = new Date(s.date + "T00:00:00")
                .toLocaleDateString("pt-PT");

            return `
                <tr>
                    <td>TUR-${String(s.id).padStart(3, "0")}</td>
                    <td>${escapeHTML(s.name)}</td>
                    <td>${s.start} - ${s.end}</td>
                    <td>${escapeHTML(s.responsible)}</td>
                    <td>${date}</td>
                    <td><span class="shifts-status status-${stateClass}">${s.status}</span></td>
                    <td>
                        <button class="shifts-table-action"
                                data-shift="${s.id}"
                                title="Alterar estado">
                            <i class="fa-solid fa-rotate"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join("");

        $("shiftsEmpty").hidden = filtered.length > 0;

        $("totalShifts").textContent = shifts.length;
        $("activeShifts").textContent =
            shifts.filter(s => s.status === "Em andamento").length;
        $("completedShifts").textContent =
            shifts.filter(s => s.status === "Concluído").length;
        $("plannedShifts").textContent =
            shifts.filter(s => s.status === "Planeado").length;
    }

    function openModal() {
        $("shiftModal").classList.add("modal-visible");
    }

    function closeModal() {
        $("shiftModal").classList.remove("modal-visible");
    }

    $("addShiftBtn").addEventListener("click", openModal);

    document.querySelectorAll("[data-close='shiftModal']").forEach(button => {
        button.addEventListener("click", closeModal);
    });

    $("shiftModal").addEventListener("click", event => {
        if (event.target.id === "shiftModal") closeModal();
    });

    $("shiftForm").addEventListener("submit", event => {
        event.preventDefault();

        const name = $("shiftName").value.trim();
        const start = $("shiftStart").value;
        const end = $("shiftEnd").value;
        const responsible = $("shiftResponsible").value;
        const date = $("shiftDate").value;

        if (!name || !start || !end || !responsible || !date) {
            alert("Preencha todos os campos.");
            return;
        }

        if (start === end) {
            alert("A hora de início e fim não podem ser iguais.");
            return;
        }

        shifts.push({
            id: Math.max(0, ...shifts.map(s => s.id)) + 1,
            name,
            start,
            end,
            responsible,
            date,
            status: "Planeado"
        });

        event.target.reset();
        closeModal();
        render();
    });

    table.addEventListener("click", event => {
        const button = event.target.closest("[data-shift]");
        if (!button) return;

        const shift = shifts.find(s => s.id === Number(button.dataset.shift));

        if (!shift) return;

        const states = ["Planeado", "Em andamento", "Concluído"];
        const index = states.indexOf(shift.status);

        shift.status = states[(index + 1) % states.length];

        render();
    });

    $("shiftSearch").addEventListener("input", render);
    $("shiftFilter").addEventListener("change", render);

    render();
})();



