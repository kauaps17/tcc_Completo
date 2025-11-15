document.addEventListener('DOMContentLoaded', function() {

    /* ------------------------------
       SOLUÇÃO A — LATERAL OCULTA
    ------------------------------ */

    // Cria o botão de toggle
    const toggleBtn = document.createElement("div");
    toggleBtn.classList.add("sidebar-toggle");
    toggleBtn.innerHTML = "☰";
    document.body.appendChild(toggleBtn);

    const sidebar = document.querySelector(".sidebar");

    // Sidebar aparece quando passa o mouse no canto
    sidebar.addEventListener("mouseenter", () => {
        sidebar.classList.add("show");
    });

    sidebar.addEventListener("mouseleave", () => {
        sidebar.classList.remove("show");
    });

    // Clique no botão mostra/oculta manualmente
    toggleBtn.addEventListener("click", () => {
        sidebar.classList.toggle("show");
        toggleBtn.classList.toggle("active");
    });
});

// Array para armazenar os registros de sono (inicialmente vazio)
let sleepRecords = [];

// Elementos DOM
const dateInput = document.getElementById('date');
const sleepTimeInput = document.getElementById('sleep-time');
const wakeTimeInput = document.getElementById('wake-time');
const qualityOptions = document.querySelectorAll('.quality-option');
const notesInput = document.getElementById('notes');
const durationDisplay = document.getElementById('duration');
const qualityDisplay = document.getElementById('quality-display');
const registerBtn = document.getElementById('register-btn');
const historyList = document.getElementById('history-list');
const emptyHistory = document.getElementById('empty-history');

// Mapeamento de qualidade para emojis e textos
const qualityMap = {
    1: { emoji: '😴', text: 'Ruim' },
    2: { emoji: '😕', text: 'Regular' },
    3: { emoji: '😊', text: 'Bom' },
    4: { emoji: '😄', text: 'Ótimo' },
    5: { emoji: '🤩', text: 'Excelente' }
};

// Seleção da qualidade do sono
qualityOptions.forEach(option => {
    option.addEventListener('click', () => {
        qualityOptions.forEach(opt => opt.classList.remove('selected'));
        option.classList.add('selected');
        
        const quality = option.getAttribute('data-value');
        qualityDisplay.textContent = qualityMap[quality].text;
    });
});

// Calcular duração do sono
function calculateDuration() {
    const sleepTime = sleepTimeInput.value;
    const wakeTime = wakeTimeInput.value;
    
    if (!sleepTime || !wakeTime) return 0;
    
    const [sleepHours, sleepMinutes] = sleepTime.split(':').map(Number);
    const [wakeHours, wakeMinutes] = wakeTime.split(':').map(Number);
    
    let sleepDate = new Date(2000, 0, 1, sleepHours, sleepMinutes);
    let wakeDate = new Date(2000, 0, 1, wakeHours, wakeMinutes);
    
    // Se o horário de acordar for menor que o de dormir, assumir que é no dia seguinte
    if (wakeDate <= sleepDate) {
        wakeDate.setDate(wakeDate.getDate() + 1);
    }
    
    const durationMs = wakeDate - sleepDate;
    const durationHours = (durationMs / (1000 * 60 * 60)).toFixed(1);
    
    durationDisplay.textContent = `${durationHours} horas`;
    return parseFloat(durationHours);
}

// Registrar novo sono
function registerSleep() {
    const date = dateInput.value;
    const sleepTime = sleepTimeInput.value;
    const wakeTime = wakeTimeInput.value;
    const selectedQuality = document.querySelector('.quality-option.selected');
    const notes = notesInput.value;
    
    if (!date || !sleepTime || !wakeTime || !selectedQuality) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
    }
    
    const quality = parseInt(selectedQuality.getAttribute('data-value'));
    const duration = calculateDuration();
    
    if (duration <= 0) {
        alert('Horário de acordar deve ser após o horário de dormir.');
        return;
    }
    
    // Criar objeto do registro de sono
    const sleepRecord = {
        id: Date.now(), // ID único baseado no timestamp
        date: date,
        sleepTime: sleepTime,
        wakeTime: wakeTime,
        duration: duration,
        quality: quality,
        notes: notes
    };
    
    // Verificar se já existe registro para esta data
    const existingRecordIndex = sleepRecords.findIndex(record => record.date === date);
    
    if (existingRecordIndex !== -1) {
        // Atualizar registro existente
        sleepRecords[existingRecordIndex] = sleepRecord;
    } else {
        // Adicionar novo registro
        sleepRecords.push(sleepRecord);
    }
    
    // Atualizar a interface
    updateHistory();
    
    // Limpar formulário (opcional)
    // clearForm();
    
    // Feedback visual
    alert('Registro de sono salvo com sucesso!');
}

// Atualizar o histórico
function updateHistory() {
    // Limpar lista atual
    historyList.innerHTML = '';
    
    // Verificar se há registros
    if (sleepRecords.length === 0) {
        emptyHistory.style.display = 'block';
        return;
    }
    
    // Esconder mensagem de histórico vazio
    emptyHistory.style.display = 'none';
    
    // Ordenar registros por data (mais recente primeiro)
    const sortedRecords = [...sleepRecords].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    // Agrupar registros por semana
    const weeklyRecords = groupByWeek(sortedRecords);
    
    // Adicionar cada semana ao histórico
    Object.keys(weeklyRecords).sort().reverse().forEach(week => {
        const weekHeader = document.createElement('div');
        weekHeader.className = 'history-week';
        weekHeader.innerHTML = `<h3>Semana ${week}</h3>`;
        historyList.appendChild(weekHeader);
        
        // Calcular totais da semana
        const weekData = weeklyRecords[week];
        const weekTotal = calculateWeekTotal(weekData);
        
        const weekSummary = document.createElement('div');
        weekSummary.className = 'daily-summary';
        weekSummary.innerHTML = `
            <div class="summary-item">
                <span>Média de sono:</span>
                <span>${weekTotal.avgDuration.toFixed(1)} horas</span>
            </div>
            <div class="summary-item">
                <span>Qualidade média:</span>
                <span>${weekTotal.avgQuality.toFixed(1)}</span>
            </div>
            <div class="summary-item summary-total">
                <span>Total de noites:</span>
                <span>${weekData.length}</span>
            </div>
        `;
        historyList.appendChild(weekSummary);
        
        // Adicionar cada registro da semana
        weekData.forEach(record => {
            const recordElement = document.createElement('div');
            recordElement.className = 'history-item';
            recordElement.innerHTML = `
                <div class="sleep-header">
                    <span class="sleep-date">${formatDate(record.date)}</span>
                    <span class="sleep-hours">${record.duration.toFixed(1)}h</span>
                </div>
                <div class="sleep-details">
                    <div class="sleep-quality">
                        <span class="quality-emoji">${qualityMap[record.quality].emoji}</span>
                        <span>${qualityMap[record.quality].text}</span>
                    </div>
                    <div class="sleep-times">
                        ${record.sleepTime} - ${record.wakeTime}
                    </div>
                </div>
                ${record.notes ? `<div class="sleep-notes">${record.notes}</div>` : ''}
                <button class="delete-btn" data-id="${record.id}">Excluir</button>
            `;
            
            historyList.appendChild(recordElement);
        });
    });
    
    // Adicionar event listeners aos botões de exclusão
    document.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', function() {
            const recordId = parseInt(this.getAttribute('data-id'));
            deleteRecord(recordId);
        });
    });
}

// Agrupar registros por semana
function groupByWeek(records) {
    const weeks = {};
    
    records.forEach(record => {
        const date = new Date(record.date);
        const weekNumber = getWeekNumber(date);
        const weekKey = ` ${weekNumber.week} (${formatWeekRange(weekNumber)})`;
        
        if (!weeks[weekKey]) {
            weeks[weekKey] = [];
        }
        weeks[weekKey].push(record);
    });
    
    return weeks;
}

// Calcular número da semana
function getWeekNumber(date) {
    const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
    const pastDaysOfYear = (date - firstDayOfYear) / 86400000;
    const weekNumber = Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
    
    // Calcular início da semana (domingo)
    const weekStart = new Date(date);
    weekStart.setDate(date.getDate() - date.getDay());
    
    // Calcular fim da semana (sábado)
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);
    
    return {
        week: weekNumber,
        start: weekStart,
        end: weekEnd
    };
}

// Formatar range da semana
function formatWeekRange(weekNumber) {
    const start = weekNumber.start.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
    const end = weekNumber.end.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
    return `${start} - ${end}`;
}

// Calcular totais da semana
function calculateWeekTotal(weekData) {
    const totalDuration = weekData.reduce((sum, record) => sum + record.duration, 0);
    const totalQuality = weekData.reduce((sum, record) => sum + record.quality, 0);
    
    return {
        avgDuration: totalDuration / weekData.length,
        avgQuality: totalQuality / weekData.length
    };
}

// Excluir registro
function deleteRecord(recordId) {
    if (confirm('Tem certeza que deseja excluir este registro de sono?')) {
        sleepRecords = sleepRecords.filter(record => record.id !== recordId);
        updateHistory();
    }
}

// Limpar formulário
function clearForm() {
    // Não limpar data e horários, apenas qualidade e observações
    qualityOptions.forEach(opt => opt.classList.remove('selected'));
    notesInput.value = '';
    qualityDisplay.textContent = '-';
    durationDisplay.textContent = '0 horas';
}

// Formatar data no formato brasileiro
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

// Event Listeners
sleepTimeInput.addEventListener('change', calculateDuration);
wakeTimeInput.addEventListener('change', calculateDuration);
registerBtn.addEventListener('click', registerSleep);

// Inicializar a interface
calculateDuration();
updateHistory();

// Selecionar primeira qualidade por padrão
if (qualityOptions.length > 0) {
    qualityOptions[2].click(); // Selecionar "Bom" por padrão
}

// Definir data atual como padrão
const today = new Date().toISOString().split('T')[0];
dateInput.value = today;