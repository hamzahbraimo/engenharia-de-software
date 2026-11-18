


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
    const closeButton = document.getElementById("closeSidebar");

    if (!sidebar || !menuToggle) return;

    let overlay = document.querySelector(".sidebar-overlay");

    if (!overlay) {
        overlay = document.createElement("div");
        overlay.className = "sidebar-overlay";
        document.body.appendChild(overlay);
    }

    function openSidebar() {
        sidebar.classList.add("mobile-open");
        overlay.classList.add("active");
    }

    function closeSidebar() {
        sidebar.classList.remove("mobile-open");
        overlay.classList.remove("active");
    }

    menuToggle.addEventListener("click", function (event) {
        event.preventDefault();

        if (window.innerWidth <= 900) {
            sidebar.classList.contains("mobile-open")
                ? closeSidebar()
                : openSidebar();
        } else {
            sidebar.classList.toggle("collapsed");
        }
    });

    if (closeButton) {
        closeButton.addEventListener("click", closeSidebar);
    }

    overlay.addEventListener("click", closeSidebar);

    sidebar.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", function () {
            if (window.innerWidth <= 900) {
                closeSidebar();
            }
        });
    });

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


/* =====================================================
   ETAPA 7 - GESTÃO DE CUSTOS
===================================================== */

(function initializeCostsPage() {

    const tableBody = document.getElementById("costsTableBody");

    if (!tableBody) return;

    const totalCostElement = document.getElementById("totalCost");
    const materialsCostElement = document.getElementById("materialsCost");
    const indirectCostElement = document.getElementById("indirectCost");
    const analyzedJobsElement = document.getElementById("analyzedJobs");

    const searchInput = document.getElementById("costSearch");
    const filterSelect = document.getElementById("costFilter");

    const modal = document.getElementById("costDetailsModal");
    const detailsContent = document.getElementById("costDetailsContent");
    const detailReference = document.getElementById("detailReference");

    const exportButton = document.getElementById("exportCostsBtn");

    const jobs = [
        {
            reference: "TRB-001",
            name: "Estrutura metálica industrial",
            materials: 28500,
            indirect: 8500,
            details: [
                { name: "Chapa de aço", quantity: 100, unit: "Kg", price: 180 },
                { name: "Parafusos industriais", quantity: 250, unit: "Un.", price: 12 }
            ]
        },
        {
            reference: "TRB-002",
            name: "Conexões metálicas especiais",
            materials: 42000,
            indirect: 12000,
            details: [
                { name: "Tubos metálicos", quantity: 60, unit: "m", price: 450 },
                { name: "Discos de corte", quantity: 30, unit: "Un.", price: 95 }
            ]
        },
        {
            reference: "TRB-003",
            name: "Suportes de fixação",
            materials: 12500,
            indirect: 4500,
            details: [
                { name: "Chapa de aço", quantity: 50, unit: "Kg", price: 180 },
                { name: "Parafusos industriais", quantity: 300, unit: "Un.", price: 12 }
            ]
        },
        {
            reference: "TRB-004",
            name: "Tubagens industriais",
            materials: 58000,
            indirect: 17500,
            details: [
                { name: "Tubos metálicos", quantity: 100, unit: "m", price: 450 },
                { name: "Varetas de soldadura", quantity: 20, unit: "Kg", price: 320 }
            ]
        },
        {
            reference: "TRB-005",
            name: "Peças de ligação",
            materials: 18000,
            indirect: 6000,
            details: [
                { name: "Chapa de aço", quantity: 70, unit: "Kg", price: 180 },
                { name: "Discos de corte", quantity: 20, unit: "Un.", price: 95 }
            ]
        },
        {
            reference: "TRB-006",
            name: "Conectores de pressão",
            materials: 35000,
            indirect: 10000,
            details: [
                { name: "Tubos metálicos", quantity: 55, unit: "m", price: 450 },
                { name: "Varetas de soldadura", quantity: 25, unit: "Kg", price: 320 }
            ]
        }
    ];

    function formatMoney(value) {
        return value.toLocaleString("pt-MZ") + " MT";
    }

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);
    }

    function getTotal(job) {
        return job.materials + job.indirect;
    }

    function renderCosts() {

        const search = searchInput.value.toLowerCase().trim();
        const filter = filterSelect.value;

        const filteredJobs = jobs.filter(job => {

            const matchesSearch =
                job.name.toLowerCase().includes(search) ||
                job.reference.toLowerCase().includes(search);

            const total = getTotal(job);

            let matchesFilter = true;

            if (filter === "high") {
                matchesFilter = total > 50000;
            }

            if (filter === "low") {
                matchesFilter = total <= 50000;
            }

            return matchesSearch && matchesFilter;
        });

        tableBody.innerHTML = filteredJobs.map(job => `
            <tr>
                <td><strong>${escapeHTML(job.reference)}</strong></td>
                <td>${escapeHTML(job.name)}</td>
                <td>${formatMoney(job.materials)}</td>
                <td>${formatMoney(job.indirect)}</td>
                <td><strong>${formatMoney(getTotal(job))}</strong></td>
                <td>
                    <button type="button"
                            class="view-cost-btn"
                            data-reference="${escapeHTML(job.reference)}"
                            title="Consultar detalhes">
                        <i class="fa-solid fa-eye"></i>
                    </button>
                </td>
            </tr>
        `).join("");

        document.getElementById("costsEmpty").hidden =
            filteredJobs.length > 0;
    }

    function updateStatistics() {

        const materials = jobs.reduce(
            (sum, job) => sum + job.materials, 0
        );

        const indirect = jobs.reduce(
            (sum, job) => sum + job.indirect, 0
        );

        totalCostElement.textContent = formatMoney(materials + indirect);
        materialsCostElement.textContent = formatMoney(materials);
        indirectCostElement.textContent = formatMoney(indirect);
        analyzedJobsElement.textContent = jobs.length;
    }

    function showDetails(reference) {

        const job = jobs.find(item => item.reference === reference);

        if (!job) return;

        detailReference.textContent = job.reference + " — " + job.name;

        const materialRows = job.details.map(item => `
            <tr>
                <td>${escapeHTML(item.name)}</td>
                <td>${item.quantity} ${escapeHTML(item.unit)}</td>
                <td>${formatMoney(item.price)}</td>
                <td>${formatMoney(item.quantity * item.price)}</td>
            </tr>
        `).join("");

        detailsContent.innerHTML = `
            <div class="cost-detail-summary">
                <p><strong>Trabalho:</strong> ${escapeHTML(job.name)}</p>
                <p><strong>Referência:</strong> ${escapeHTML(job.reference)}</p>
            </div>

            <h3 style="margin:20px 0 12px;color:#17365D;">
                Materiais consumidos
            </h3>

            <div style="overflow-x:auto;">
                <table class="costs-table">
                    <thead>
                        <tr>
                            <th>Material</th>
                            <th>Quantidade</th>
                            <th>Preço unitário</th>
                            <th>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>${materialRows}</tbody>
                </table>
            </div>

            <div class="cost-detail-totals" style="margin-top:20px;">
                <p>Custos de materiais:
                    <strong>${formatMoney(job.materials)}</strong>
                </p>
                <p>Custos indiretos:
                    <strong>${formatMoney(job.indirect)}</strong>
                </p>
                <hr style="margin:12px 0;border:0;border-top:1px solid #e7ebf0;">
                <p style="font-size:16px;color:#17365D;">
                    <strong>Custo total: ${formatMoney(getTotal(job))}</strong>
                </p>
            </div>
        `;

        modal.classList.add("active");
    }

    function exportCosts() {

        const headers = [
            "Referencia",
            "Trabalho",
            "Materiais (MT)",
            "Custos indiretos (MT)",
            "Custo total (MT)"
        ];

        const rows = jobs.map(job => [
            job.reference,
            job.name,
            job.materials,
            job.indirect,
            getTotal(job)
        ]);

        const csv = [
            headers,
            ...rows
        ].map(row =>
            row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(";")
        ).join("\n");

        const blob = new Blob(["\uFEFF" + csv], {
            type: "text/csv;charset=utf-8;"
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "relatorio-custos-acme.csv";
        link.click();

        URL.revokeObjectURL(url);
    }

    searchInput.addEventListener("input", renderCosts);
    filterSelect.addEventListener("change", renderCosts);

    tableBody.addEventListener("click", event => {

        const button = event.target.closest(".view-cost-btn");

        if (!button) return;

        showDetails(button.dataset.reference);
    });

    document.querySelectorAll('[data-close="costDetailsModal"]').forEach(button => {
        button.addEventListener("click", () => {
            modal.classList.remove("active");
        });
    });

    modal.addEventListener("click", event => {
        if (event.target === modal) {
            modal.classList.remove("active");
        }
    });

    exportButton.addEventListener("click", exportCosts);

    updateStatistics();
    renderCosts();

})();


/* =====================================================
   ETAPA 7 - RELATÓRIOS
===================================================== */

(function initializeReportsPage() {

    const productionChart = document.getElementById("productionChart");

    if (!productionChart) return;

    const costDistribution = document.getElementById("costDistribution");

    const periodSelect = document.getElementById("reportPeriod");
    const typeSelect = document.getElementById("reportType");
    const applyButton = document.getElementById("applyReportFilters");
    const exportButton = document.getElementById("exportReportsBtn");

    const completedElement = document.getElementById("reportCompleted");
    const hoursElement = document.getElementById("reportHours");
    const costElement = document.getElementById("reportCost");
    const workersElement = document.getElementById("reportWorkers");

    const reportData = {
        week: {
            completed: 8,
            hours: 112,
            cost: 72500,
            workers: 8,
            production: [3, 5, 4, 6, 5, 8],
            labels: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"]
        },
        month: {
            completed: 28,
            hours: 436,
            cost: 284500,
            workers: 12,
            production: [12, 18, 15, 23, 19, 28],
            labels: ["Sem 1", "Sem 2", "Sem 3", "Sem 4", "Sem 5", "Sem 6"]
        },
        year: {
            completed: 312,
            hours: 4850,
            cost: 3150000,
            workers: 15,
            production: [18, 22, 20, 25, 28, 30, 24, 32, 26, 29, 35, 23],
            labels: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun",
                     "Jul", "Ago", "Set", "Out", "Nov", "Dez"]
        }
    };

    function formatMoney(value) {
        return value.toLocaleString("pt-MZ") + " MT";
    }

    function renderProductionChart(data) {

        const maxValue = Math.max(...data.production, 1);

        productionChart.innerHTML = data.production.map((value, index) => {

            const height = (value / maxValue) * 100;

            return `
                <div class="chart-column">
                    <strong>${value}</strong>
                    <div class="bar" style="height:${height}%"></div>
                    <span>${data.labels[index]}</span>
                </div>
            `;
        }).join("");
    }

    function renderCostDistribution(data) {

        const materials = Math.round(data.cost * 0.68);
        const indirect = Math.round(data.cost * 0.22);
        const labor = data.cost - materials - indirect;

        const categories = [
            {
                name: "Materiais",
                value: materials,
                percentage: 68
            },
            {
                name: "Custos indiretos",
                value: indirect,
                percentage: 22
            },
            {
                name: "Mão de obra",
                value: labor,
                percentage: 10
            }
        ];

        costDistribution.innerHTML = categories.map(category => `
            <div class="distribution-item">
                <div class="distribution-label">
                    <span>${category.name}</span>
                    <strong>${formatMoney(category.value)}</strong>
                </div>

                <div class="distribution-bar">
                    <span style="width:${category.percentage}%"></span>
                </div>
            </div>
        `).join("");
    }

    function applyFilters() {

        const period = periodSelect.value;
        const type = typeSelect.value;

        const data = reportData[period];

        completedElement.textContent = data.completed;
        hoursElement.textContent = data.hours.toLocaleString("pt-MZ") + " h";
        costElement.textContent = formatMoney(data.cost);
        workersElement.textContent = data.workers;

        renderProductionChart(data);
        renderCostDistribution(data);

        // Visibilidade demonstrativa das secções
        const productionPanel = productionChart.closest(".report-panel");
        const distributionPanel = costDistribution.closest(".report-panel");
        const performancePanel = document.querySelector(".reports-panel");

        productionPanel.style.display =
            type === "general" || type === "production" ? "" : "none";

        distributionPanel.style.display =
            type === "general" || type === "costs" ? "" : "none";

        performancePanel.style.display =
            type === "general" || type === "performance" ? "" : "none";
    }

    function exportReport() {

        const period = periodSelect.value;
        const data = reportData[period];

        const content = [
            ["Indicador", "Valor"],
            ["Periodo", period],
            ["Trabalhos concluidos", data.completed],
            ["Horas de producao", data.hours],
            ["Custo de producao (MT)", data.cost],
            ["Artesaos ativos", data.workers]
        ].map(row =>
            row.map(value =>
                `"${String(value).replace(/"/g, '""')}"`
            ).join(";")
        ).join("\n");

        const blob = new Blob(["\uFEFF" + content], {
            type: "text/csv;charset=utf-8;"
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "relatorio-acme.csv";
        link.click();

        URL.revokeObjectURL(url);
    }

    applyButton.addEventListener("click", applyFilters);
    exportButton.addEventListener("click", exportReport);

    applyFilters();

})();


/* =====================================================
   ETAPA 8 - ANÁLISE HISTÓRICA
===================================================== */

(function initializeHistoricalAnalysis() {

    const historyTableBody = document.getElementById("historyTableBody");

    // Impede a execução noutras páginas
    if (!historyTableBody) return;

    const startDateInput = document.getElementById("historyStartDate");
    const endDateInput = document.getElementById("historyEndDate");
    const statusFilter = document.getElementById("historyStatus");
    const searchInput = document.getElementById("historySearch");

    const totalJobsElement = document.getElementById("historyTotalJobs");
    const completedJobsElement = document.getElementById("historyCompletedJobs");
    const totalHoursElement = document.getElementById("historyTotalHours");
    const totalCostElement = document.getElementById("historyTotalCost");

    const chartContainer = document.getElementById("historyProductionChart");
    const artisanTableBody = document.getElementById("artisanHistoryBody");
    const emptyMessage = document.getElementById("historyEmpty");

    const applyButton = document.getElementById("applyHistoryFilters");
    const resetButton = document.getElementById("resetHistoryFilters");

    const currencyFormatter = new Intl.NumberFormat("pt-MZ", {
        maximumFractionDigits: 0
    });

    function formatCurrency(value) {
        return currencyFormatter.format(value) + " MT";
    }

    // Dados fictícios para demonstração
    const historicalJobs = [
        {
            reference: "JOB-2026-001",
            name: "Conexão metálica tipo A",
            artisan: "João Manuel",
            date: "2026-01-12",
            hours: 18,
            cost: 12500,
            status: "completed"
        },
        {
            reference: "JOB-2026-002",
            name: "Flange industrial",
            artisan: "Carlos Alberto",
            date: "2026-01-20",
            hours: 24,
            cost: 18500,
            status: "completed"
        },
        {
            reference: "JOB-2026-003",
            name: "Tubo de ligação",
            artisan: "Pedro Luís",
            date: "2026-02-08",
            hours: 15,
            cost: 9800,
            status: "completed"
        },
        {
            reference: "JOB-2026-004",
            name: "Adaptador metálico",
            artisan: "João Manuel",
            date: "2026-02-18",
            hours: 21,
            cost: 14300,
            status: "completed"
        },
        {
            reference: "JOB-2026-005",
            name: "Conexão hidráulica",
            artisan: "António José",
            date: "2026-03-05",
            hours: 28,
            cost: 22000,
            status: "completed"
        },
        {
            reference: "JOB-2026-006",
            name: "Flange de pressão",
            artisan: "Carlos Alberto",
            date: "2026-03-17",
            hours: 32,
            cost: 27500,
            status: "completed"
        },
        {
            reference: "JOB-2026-007",
            name: "Suporte industrial",
            artisan: "Pedro Luís",
            date: "2026-04-09",
            hours: 12,
            cost: 8500,
            status: "completed"
        },
        {
            reference: "JOB-2026-008",
            name: "Conexão especial",
            artisan: "António José",
            date: "2026-04-22",
            hours: 26,
            cost: 19500,
            status: "completed"
        },
        {
            reference: "JOB-2026-009",
            name: "Estrutura metálica",
            artisan: "João Manuel",
            date: "2026-05-11",
            hours: 35,
            cost: 31000,
            status: "completed"
        },
        {
            reference: "JOB-2026-010",
            name: "Tubo reforçado",
            artisan: "Carlos Alberto",
            date: "2026-05-25",
            hours: 20,
            cost: 16000,
            status: "completed"
        },
        {
            reference: "JOB-2026-011",
            name: "Adaptador industrial",
            artisan: "Pedro Luís",
            date: "2026-06-13",
            hours: 17,
            cost: 11800,
            status: "completed"
        },
        {
            reference: "JOB-2026-012",
            name: "Flange especial",
            artisan: "António José",
            date: "2026-06-28",
            hours: 30,
            cost: 24500,
            status: "in-progress"
        },
        {
            reference: "JOB-2026-013",
            name: "Conexão de pressão",
            artisan: "João Manuel",
            date: "2026-07-14",
            hours: 22,
            cost: 17500,
            status: "completed"
        },
        {
            reference: "JOB-2026-014",
            name: "Tubo industrial",
            artisan: "Carlos Alberto",
            date: "2026-07-29",
            hours: 19,
            cost: 13500,
            status: "in-progress"
        },
        {
            reference: "JOB-2026-015",
            name: "Suporte metálico",
            artisan: "Pedro Luís",
            date: "2026-08-16",
            hours: 25,
            cost: 20500,
            status: "completed"
        },
        {
            reference: "JOB-2026-016",
            name: "Conexão hidráulica",
            artisan: "António José",
            date: "2026-08-27",
            hours: 16,
            cost: 11200,
            status: "in-progress"
        }
    ];

    const artisanNames = [
        "João Manuel",
        "Carlos Alberto",
        "Pedro Luís",
        "António José"
    ];

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, function (character) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[character];
        });
    }

    function getFilteredJobs() {

        const startDate = startDateInput.value;
        const endDate = endDateInput.value;
        const selectedStatus = statusFilter.value;
        const search = searchInput.value.trim().toLowerCase();

        return historicalJobs.filter(job => {

            const matchesStart = !startDate || job.date >= startDate;
            const matchesEnd = !endDate || job.date <= endDate;

            const matchesStatus =
                selectedStatus === "all" ||
                job.status === selectedStatus;

            const matchesSearch =
                job.reference.toLowerCase().includes(search) ||
                job.name.toLowerCase().includes(search) ||
                job.artisan.toLowerCase().includes(search);

            return matchesStart &&
                matchesEnd &&
                matchesStatus &&
                matchesSearch;
        });
    }

    function renderHistoryTable(jobs) {

        historyTableBody.innerHTML = "";

        jobs.forEach(job => {

            const statusLabel = job.status === "completed"
                ? "Concluído"
                : "Em produção";

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${escapeHTML(job.reference)}</td>
                <td>${escapeHTML(job.name)}</td>
                <td>${escapeHTML(job.artisan)}</td>
                <td>${new Date(job.date + "T12:00:00").toLocaleDateString("pt-PT")}</td>
                <td>${job.hours} h</td>
                <td>${formatCurrency(job.cost)}</td>
                <td>
                    <span class="history-status ${job.status}">
                        ${statusLabel}
                    </span>
                </td>
            `;

            historyTableBody.appendChild(row);
        });

        emptyMessage.hidden = jobs.length > 0;
    }

    function renderStatistics(jobs) {

        const completedJobs = jobs.filter(
            job => job.status === "completed"
        );

        const totalHours = jobs.reduce(
            (total, job) => total + job.hours, 0
        );

        const totalCost = jobs.reduce(
            (total, job) => total + job.cost, 0
        );

        totalJobsElement.textContent = jobs.length;

        completedJobsElement.textContent = completedJobs.length;

        totalHoursElement.textContent = totalHours + " h";

        totalCostElement.textContent = formatCurrency(totalCost);
    }

    function renderArtisanPerformance(jobs) {

        artisanTableBody.innerHTML = "";

        artisanNames.forEach(name => {

            const artisanJobs = jobs.filter(
                job => job.artisan === name
            );

            const completed = artisanJobs.filter(
                job => job.status === "completed"
            );

            const hours = completed.reduce(
                (total, job) => total + job.hours, 0
            );

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${escapeHTML(name)}</td>
                <td>${completed.length}</td>
                <td>${hours} h</td>
                <td>
                    ${artisanJobs.length > 0
                        ? Math.round((completed.length / artisanJobs.length) * 100) + "%"
                        : "—"}
                </td>
            `;

            artisanTableBody.appendChild(row);
        });
    }

    function renderProductionChart(jobs) {

        chartContainer.innerHTML = "";

        const months = [
            { label: "Jan", number: "01" },
            { label: "Fev", number: "02" },
            { label: "Mar", number: "03" },
            { label: "Abr", number: "04" },
            { label: "Mai", number: "05" },
            { label: "Jun", number: "06" },
            { label: "Jul", number: "07" },
            { label: "Ago", number: "08" },
            { label: "Set", number: "09" },
            { label: "Out", number: "10" },
            { label: "Nov", number: "11" },
            { label: "Dez", number: "12" }
        ];

        const monthlyData = months.map(month => {

            const count = jobs.filter(job =>
                job.status === "completed" &&
                job.date.substring(5, 7) === month.number
            ).length;

            return {
                label: month.label,
                count: count
            };
        });

        const maxValue = Math.max(
            ...monthlyData.map(month => month.count),
            1
        );

        monthlyData.forEach(month => {

            const column = document.createElement("div");
            column.className = "history-chart-column";

            const height = (month.count / maxValue) * 145;

            column.innerHTML = `
                <strong>${month.count}</strong>
                <div class="history-bar"
                     style="height: ${height}px"></div>
                <span>${month.label}</span>
            `;

            chartContainer.appendChild(column);
        });
    }

    function renderHistory() {

        const filteredJobs = getFilteredJobs();

        renderHistoryTable(filteredJobs);
        renderStatistics(filteredJobs);
        renderArtisanPerformance(filteredJobs);
        renderProductionChart(filteredJobs);
    }

    // Aplicar filtros
    applyButton.addEventListener("click", function () {

        if (
            startDateInput.value &&
            endDateInput.value &&
            startDateInput.value > endDateInput.value
        ) {
            alert("A data inicial não pode ser posterior à data final.");
            return;
        }

        renderHistory();
    });

    // Pesquisa dinâmica
    searchInput.addEventListener("input", renderHistory);

    // Limpar filtros
    resetButton.addEventListener("click", function () {

        startDateInput.value = "";
        endDateInput.value = "";
        statusFilter.value = "all";
        searchInput.value = "";

        renderHistory();
    });

    // Renderização inicial
    renderHistory();

})();




