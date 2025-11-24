// Variável global para controlar o consumo de água
let waterConsumed = 0;
const waterGoal = 2000;

// Função para modificar o consumo de água
function changeWater(amount) {
    waterConsumed += amount;
    if (waterConsumed < 0) waterConsumed = 0;
    updateWaterDisplay();
    
    if (amount > 0) {
        showNotification(`+${amount}ml de água adicionados!`, 'success');
    } else {
        showNotification(`${Math.abs(amount)}ml de água removidos!`, 'success');
    }
}

// Função para atualizar o display de água
function updateWaterDisplay() {
    const waterIntakeElement = document.getElementById('water-intake');
    const waterProgressElement = document.getElementById('water-progress');
    const waterPercentageElement = document.getElementById('water-percentage');
    const waterBarElement = document.getElementById('water-bar');
    
    const percentage = Math.min((waterConsumed / waterGoal) * 100, 100);
    
    if (waterIntakeElement) waterIntakeElement.textContent = `${waterConsumed}ml`;
    if (waterProgressElement) waterProgressElement.textContent = waterConsumed;
    if (waterPercentageElement) waterPercentageElement.textContent = `${Math.round(percentage)}%`;
    if (waterBarElement) waterBarElement.style.width = `${percentage}%`;
}

// FUNÇÃO GLOBAL SIMPLES PARA TOGGLE DO MENU
function toggleProfileMenu() {
    const menu = document.getElementById('profileMenu');
    if (menu) {
        menu.classList.toggle('active');
    }
}

// Fecha o menu quando clicar fora
document.addEventListener('click', function(e) {
    const menu = document.getElementById('profileMenu');
    const avatar = document.querySelector('.user-avatar');
    
    if (menu && menu.classList.contains('active') && 
        !menu.contains(e.target) && 
        !avatar.contains(e.target)) {
        menu.classList.remove('active');
    }
});

// Variável global para o gráfico
let activityChart = null;

document.addEventListener('DOMContentLoaded', function() {
    console.log('Dashboard carregando...');

    // Elementos da página
    const currentDateElement = document.getElementById('current-date');
    const userNameElement = document.getElementById('user-name');
    const stepsTodayElement = document.getElementById('steps-today');
    const caloriesTodayElement = document.getElementById('calories-today');
    const sleepHoursElement = document.getElementById('sleep-hours');
    const logoutButton = document.getElementById('logout');
    const remindersList = document.getElementById('reminders-list');
    const addReminderButton = document.querySelector('.btn-secondary');

    // Dados de exemplo
    const userData = {
        name: "Usuário",
        todayStats: {
            steps: 0,
            calories: 0,
            sleep: 0,
            water: 0
        },
        weeklyActivity: {
            labels: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"],
            steps: [0, 0, 0, 0, 0, 0, 0],
            calories: [0, 0, 0, 0, 0, 0, 0]
        },
        reminders: [
            
        ]
    };

    // Inicialização
    initDashboard();

    function initDashboard() {
        console.log('Inicializando dashboard...');
        updateDate();
        loadUserData();
        setupChart();
        setupEventListeners();
    }

    function updateDate() {
        if (!currentDateElement) return;
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        currentDateElement.textContent = new Date().toLocaleDateString('pt-BR', options);
    }

    function loadUserData() {
        // Carrega nome do localStorage
        const savedUserName = localStorage.getItem('currentUserName');
        
        if (userNameElement) {
            userNameElement.textContent = savedUserName || userData.name;
        }
        
        if (stepsTodayElement) stepsTodayElement.textContent = userData.todayStats.steps.toLocaleString('pt-BR');
        if (caloriesTodayElement) caloriesTodayElement.textContent = userData.todayStats.calories.toLocaleString('pt-BR');
        if (sleepHoursElement) sleepHoursElement.textContent = `${userData.todayStats.sleep}h`;
        
        // Inicializa a água
        waterConsumed = userData.todayStats.water;
        updateWaterDisplay();
        
        loadReminders();
    }

    function loadReminders() {
        if (!remindersList) return;
        
        remindersList.innerHTML = '';
        userData.reminders.forEach(reminder => {
            const li = document.createElement('li');
            li.innerHTML = `
                ${reminder}
                <button class="delete-reminder">×</button>
            `;
            remindersList.appendChild(li);
        });
        
        // Event listeners para deletar lembretes
        document.querySelectorAll('.delete-reminder').forEach(button => {
            button.addEventListener('click', function() {
                const reminderText = this.parentNode.textContent.replace('×', '').trim();
                deleteReminder(reminderText);
            });
        });
    }

    function setupChart() {
        const activityChartCanvas = document.getElementById('activityChart');
        if (!activityChartCanvas) {
            console.error('Canvas do gráfico não encontrado!');
            return;
        }

        // Destrói gráfico anterior se existir
        if (activityChart) {
            activityChart.destroy();
        }

        const ctx = activityChartCanvas.getContext('2d');
        
        activityChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: userData.weeklyActivity.labels,
                datasets: [
                    {
                        label: 'Passos',
                        data: userData.weeklyActivity.steps,
                        backgroundColor: 'rgba(74, 111, 165, 0.8)',
                        borderColor: 'rgba(74, 111, 165, 1)',
                        borderWidth: 1,
                        borderRadius: 5,
                        yAxisID: 'y'
                    },
                    {
                        label: 'Calorias',
                        data: userData.weeklyActivity.calories,
                        backgroundColor: 'rgba(0, 180, 216, 0.6)',
                        borderColor: 'rgba(0, 180, 216, 1)',
                        borderWidth: 2,
                        type: 'line',
                        tension: 0.4,
                        fill: false,
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        }
                    },
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'Passos'
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'Calorias'
                        },
                        grid: {
                            drawOnChartArea: false
                        }
                    }
                }
            }
        });

        console.log('Gráfico criado com sucesso!');
    }

    function setupEventListeners() {
        // Logout
        if (logoutButton) {
            logoutButton.addEventListener('click', function(e) {
                e.preventDefault();
                localStorage.removeItem('isLoggedIn');
                sessionStorage.removeItem('isLoggedIn');
                localStorage.removeItem('currentUserName');
                window.location.href = 'login.html';
            });
        }

        // Adicionar lembretes
        if (addReminderButton) {
            addReminderButton.addEventListener('click', function() {
                const newReminder = prompt('Adicionar novo lembrete:');
                if (newReminder && newReminder.trim() !== '') {
                    addReminder(newReminder.trim());
                }
            });
        }

        // Sidebar toggle
        const toggleBtn = document.querySelector('.sidebar-toggle');
        const sidebar = document.querySelector('.sidebar');
        
        if (toggleBtn && sidebar) {
            toggleBtn.addEventListener('click', function() {
                sidebar.classList.toggle('show');
            });
        }
    }

    function addReminder(reminder) {
        userData.reminders.push(reminder);
        loadReminders();
        showNotification('Lembrete adicionado com sucesso!', 'success');
    }

    function deleteReminder(reminder) {
        const index = userData.reminders.indexOf(reminder);
        if (index > -1) {
            userData.reminders.splice(index, 1);
            loadReminders();
            showNotification('Lembrete removido com sucesso!', 'success');
        }
    }

    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 24px;
            border-radius: 8px;
            color: white;
            background-color: ${type === 'success' ? '#06d6a0' : '#ef476f'};
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 1000;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    console.log('Dashboard inicializado com sucesso!');
});