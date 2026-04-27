// Initial Data Model based on image
const initialData = [
    { id: '1', nome: 'AGUA DOCE', contabil: 'STADLER', folhaFech: true, fConfer: true, folhasEnv: true, folhasAss: true, relDentSol: false, relDentRec: false, obs: 'falta dra' },
    { id: '2', nome: 'ALFREDO', contabil: 'STADLER', folhaFech: true, fConfer: true, folhasEnv: true, folhasAss: false, relDentSol: false, relDentRec: false, obs: '' },
    { id: '3', nome: 'AURORA', contabil: 'STADLER', folhaFech: true, fConfer: true, folhasEnv: true, folhasAss: false, relDentSol: false, relDentRec: false, obs: '' },
    { id: '4', nome: 'IMBUIA', contabil: 'STADLER', folhaFech: true, fConfer: true, folhasEnv: true, folhasAss: false, relDentSol: false, relDentRec: false, obs: '' },
    { id: '5', nome: 'M4S', contabil: 'STADLER', folhaFech: true, fConfer: true, folhasEnv: true, folhasAss: true, relDentSol: false, relDentRec: false, obs: '' },
    { id: '6', nome: 'RIO DO CAMPO', contabil: 'STADLER', folhaFech: true, fConfer: true, folhasEnv: true, folhasAss: true, relDentSol: false, relDentRec: false, obs: '' },
    { id: '7', nome: 'TREZE DE MAIO', contabil: 'STADLER', folhaFech: true, fConfer: true, folhasEnv: true, folhasAss: false, relDentSol: false, relDentRec: false, obs: '' },
    { id: '8', nome: 'SA PROTESE', contabil: 'WELTER', folhaFech: true, fConfer: true, folhasEnv: false, folhasAss: false, relDentSol: false, relDentRec: false, obs: '' },
    { id: '9', nome: 'Otacilio Costa', contabil: 'MVR', folhaFech: true, fConfer: true, folhasEnv: true, folhasAss: true, relDentSol: false, relDentRec: false, obs: '' }
];

let currentDate = new Date(2026, 2, 1); // March 2026
let clinicsData = {};

// Initialize Lucide Icons
lucide.createIcons();

// Elements
const tableBody = document.getElementById('tableBody');
const monthDisplay = document.getElementById('currentMonthDisplay');
const prevMonthBtn = document.getElementById('prevMonth');
const nextMonthBtn = document.getElementById('nextMonth');
const addClinicBtn = document.getElementById('addClinicBtn');
const printBtn = document.getElementById('printBtn');
const modal = document.getElementById('modal');
const clinicForm = document.getElementById('clinicForm');
const cancelModalBtn = document.getElementById('cancelModalBtn');

const totalClinicsEl = document.getElementById('totalClinics');
const totalClosedEl = document.getElementById('totalClosed');
const totalFConferEl = document.getElementById('totalFConfer');
const totalFolhasEnvEl = document.getElementById('totalFolhasEnv');
const totalFolhasAssEl = document.getElementById('totalFolhasAss');
const totalRelDentSolEl = document.getElementById('totalRelDentSol');
const totalRelDentRecEl = document.getElementById('totalRelDentRec');
// Months Array for Display
const months = [
    'JANEIRO', 'FEVEREIRO', 'MARÇO', 'ABRIL', 'MAIO', 'JUNHO',
    'JULHO', 'AGOSTO', 'SETEMBRO', 'OUTUBRO', 'NOVEMBRO', 'DEZEMBRO'
];

// LocalStorage Helper
function getMonthKey() {
    return `clinicsData_${currentDate.getFullYear()}_${currentDate.getMonth()}`;
}

function loadData() {
    const key = getMonthKey();
    const stored = localStorage.getItem(key);
    if (stored) {
        clinicsData[key] = JSON.parse(stored);
    } else {
        // Se não tem dados e é março de 2026, carregar inicial, senão carregar vazio ou clonar do mês anterior
        if (currentDate.getFullYear() === 2026 && currentDate.getMonth() === 2) {
             clinicsData[key] = JSON.parse(JSON.stringify(initialData));
        } else {
             clinicsData[key] = [];
        }
    }
}

function saveData() {
    const key = getMonthKey();
    localStorage.setItem(key, JSON.stringify(clinicsData[key]));
    updateSummary();
}

function updateMonthDisplay() {
    monthDisplay.innerText = `${months[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
    loadData();
    renderTable();
}

// Row Color Logic
function getRowClass(contabil) {
    const c = contabil.toUpperCase().trim();
    if (c === 'STADLER') return 'row-stadler';
    if (c === 'WELTER') return 'row-welter';
    if (c === 'MVR') return 'row-mvr';
    return 'row-other';
}

// Render Table
function renderTable() {
    const key = getMonthKey();
    const data = clinicsData[key] || [];
    
    tableBody.innerHTML = '';
    
    data.forEach((clinic, index) => {
        const tr = document.createElement('tr');
        tr.className = getRowClass(clinic.contabil);
        
        tr.innerHTML = `
            <td>${clinic.nome}</td>
            <td>${clinic.contabil}</td>
            <td><input type="checkbox" data-index="${index}" data-field="folhaFech" ${clinic.folhaFech ? 'checked' : ''}></td>
            <td><input type="checkbox" data-index="${index}" data-field="fConfer" ${clinic.fConfer ? 'checked' : ''}></td>
            <td><input type="checkbox" data-index="${index}" data-field="folhasEnv" ${clinic.folhasEnv ? 'checked' : ''}></td>
            <td><input type="checkbox" data-index="${index}" data-field="folhasAss" ${clinic.folhasAss ? 'checked' : ''}></td>
            <td><input type="checkbox" data-index="${index}" data-field="relDentSol" ${clinic.relDentSol ? 'checked' : ''}></td>
            <td><input type="checkbox" data-index="${index}" data-field="relDentRec" ${clinic.relDentRec ? 'checked' : ''}></td>
            <td><input type="text" data-index="${index}" data-field="obs" value="${clinic.obs || ''}" placeholder="..."></td>
            <td class="actions-col">
                <button class="action-btn delete-btn" data-index="${index}" title="Remover"><i data-lucide="trash-2"></i></button>
            </td>
        `;
        tableBody.appendChild(tr);
    });

    // Add empty rows if needed for visual padding (like the purple ones in the image)
    const emptyRowsCount = Math.max(0, 12 - data.length);
    for(let i=0; i<3; i++) {
        const tr = document.createElement('tr');
        tr.className = 'row-other';
        tr.innerHTML = `<td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td class="actions-col"></td>`;
        tableBody.appendChild(tr);
    }

    lucide.createIcons();
    attachEventListenersToTable();
    updateSummary();
}

function attachEventListenersToTable() {
    const checkboxes = tableBody.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(cb => {
        cb.addEventListener('change', (e) => {
            const index = e.target.getAttribute('data-index');
            const field = e.target.getAttribute('data-field');
            const key = getMonthKey();
            clinicsData[key][index][field] = e.target.checked;
            saveData();
        });
    });

    const inputs = tableBody.querySelectorAll('input[type="text"]');
    inputs.forEach(input => {
        input.addEventListener('change', (e) => {
            const index = e.target.getAttribute('data-index');
            const field = e.target.getAttribute('data-field');
            const key = getMonthKey();
            clinicsData[key][index][field] = e.target.value;
            saveData();
        });
    });

    const deleteBtns = tableBody.querySelectorAll('.delete-btn');
    deleteBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Find closest button in case icon is clicked
            const button = e.target.closest('.delete-btn');
            const index = button.getAttribute('data-index');
            if(confirm('Tem certeza que deseja remover esta clínica do mês atual?')) {
                const key = getMonthKey();
                clinicsData[key].splice(index, 1);
                saveData();
                renderTable();
            }
        });
    });
}

function updateSummary() {
    const key = getMonthKey();
    const data = clinicsData[key] || [];
    
    totalClinicsEl.innerText = data.length;
    totalClosedEl.innerText = data.filter(c => c.folhaFech).length;
    totalFConferEl.innerText = data.filter(c => c.fConfer).length;
    totalFolhasEnvEl.innerText = data.filter(c => c.folhasEnv).length;
    totalFolhasAssEl.innerText = data.filter(c => c.folhasAss).length;
    totalRelDentSolEl.innerText = data.filter(c => c.relDentSol).length;
    totalRelDentRecEl.innerText = data.filter(c => c.relDentRec).length;
}

// Event Listeners
prevMonthBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    updateMonthDisplay();
});

nextMonthBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    updateMonthDisplay();
});

addClinicBtn.addEventListener('click', () => {
    document.getElementById('modalTitle').innerText = 'Adicionar Clínica';
    clinicForm.reset();
    document.getElementById('clinicId').value = '';
    modal.classList.remove('hidden');
});

cancelModalBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
});

clinicForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('clinicName').value;
    const accountant = document.getElementById('clinicAccountant').value;
    
    const key = getMonthKey();
    
    const newClinic = {
        id: Date.now().toString(),
        nome: name.toUpperCase(),
        contabil: accountant.toUpperCase(),
        folhaFech: false,
        fConfer: false,
        folhasEnv: false,
        folhasAss: false,
        relDentSol: false,
        relDentRec: false,
        obs: ''
    };
    
    clinicsData[key].push(newClinic);
    saveData();
    renderTable();
    modal.classList.add('hidden');
});

printBtn.addEventListener('click', () => {
    window.print();
});

// Init
updateMonthDisplay();
