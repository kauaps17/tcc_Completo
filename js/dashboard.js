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

document.addEventListener('DOMContentLoaded', function() {

    const currentDateElement = document.getElementById('current-date');
    const userNameElement = document.getElementById('user-name');
    const stepsTodayElement = document.getElementById('steps-today');
    const caloriesTodayElement = document.getElementById('calories-today');
    const sleepHoursElement = document.getElementById('sleep-hours');
    const waterIntakeElement = document.getElementById('water-intake');
    const profileMenu = document.getElementById('profileMenu');
    const logoutButton = document.getElementById('logout');
    const remindersList = document.getElementById('reminders-list');
    const addReminderButton = document.querySelector('.btn-secondary');
    const activityChartCanvas = document.getElementById('activityChart');
  
   
    const userData = {
      name: "Kauã Santos",
      dailyGoals: {
        
      },
      todayStats: {
        steps: 0,
        calories: 0,
        sleep: 0, 
        water: 0
      },
      weeklyActivity: {
        labels: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"],
      },
      reminders: [
        "Tomar medicamento às 10:00",
        "Beber água",
        "Caminhar por 30 minutos"
      ]
    };
  
   
    initDashboard();
  
    
    function initDashboard() {
      updateDate();
      loadUserData();
      setupChart();
      setupEventListeners();
    }
  
    
    function updateDate() {
      const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      };
      currentDateElement.textContent = new Date().toLocaleDateString('pt-BR', options);
    }
  
  
    function loadUserData() {
     
      userNameElement.textContent = userData.name;
     
      stepsTodayElement.textContent = userData.todayStats.steps.toLocaleString('pt-BR');
      caloriesTodayElement.textContent = userData.todayStats.calories.toLocaleString('pt-BR');
      sleepHoursElement.textContent = `${userData.todayStats.sleep}h`;
      waterIntakeElement.textContent = `${userData.todayStats.water}ml`;
      
     
      loadReminders();
    }
  
    
    function loadReminders() {
      remindersList.innerHTML = '';
      userData.reminders.forEach(reminder => {
        const li = document.createElement('li');
        li.innerHTML = `
          ${reminder}
          <button class="delete-reminder">×</button>
        `;
        remindersList.appendChild(li);
      });
      
      
      document.querySelectorAll('.delete-reminder').forEach(button => {
        button.addEventListener('click', function() {
          const reminderText = this.parentNode.textContent.replace('×', '').trim();
          deleteReminder(reminderText);
        });
      });
    }
  
   
    function setupChart() {
      const ctx = activityChartCanvas.getContext('2d');
      const activityChart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: userData.weeklyActivity.labels,
          datasets: [
            {
              label: 'Passos',
              data: userData.weeklyActivity.steps,
              backgroundColor: 'rgba(43, 89, 195, 0.7)',
              borderColor: 'rgba(43, 89, 195, 1)',
              borderWidth: 1,
              yAxisID: 'y'
            },
            {
              label: 'Calorias',
              data: userData.weeklyActivity.calories,
              backgroundColor: 'rgba(0, 180, 216, 0.7)',
              borderColor: 'rgba(0, 180, 216, 1)',
              borderWidth: 1,
              type: 'line',
              yAxisID: 'y1'
            }
          ]
        },
        options: {
          responsive: true,
          plugins: {
            title: {
              display: false
            },
            legend: {
              position: 'top',
            }
          },
          scales: {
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
    }
  
    
    function setupEventListeners() {
     
      document.querySelector('.user-avatar').addEventListener('click', toggleProfileMenu);
      
      
      logoutButton.addEventListener('click', function(e) {
        e.preventDefault();
       
       
       
        window.location.href = 'login.html';
      });
      
      
      addReminderButton.addEventListener('click', function() {
        const newReminder = prompt('Adicionar novo lembrete:');
        if (newReminder && newReminder.trim() !== '') {
          addReminder(newReminder.trim());
        }
      });
      
     
      document.addEventListener('click', function(e) {
        if (!e.target.closest('.user-avatar') && !e.target.closest('.profile-menu')) {
          profileMenu.classList.remove('active');
        }
      });
    }
  
    
    function toggleProfileMenu() {
      profileMenu.classList.toggle('active');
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
      notification.className = `notification notification-${type}`;
      notification.textContent = message;
      
      
      notification.style.position = 'fixed';
      notification.style.left = '20px';
      notification.style.top = '20px';
      notification.style.right = '20px';
      notification.style.padding = '12px 24px';
      notification.style.borderRadius = '8px';
      notification.style.color = 'white';
      notification.style.backgroundColor = type === 'success' ? '#06d6a0' : '#ef476f';
      notification.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
      notification.style.zIndex = '1000';
      notification.style.animation = 'fadeIn 0.3s ease-out';
      
      document.body.appendChild(notification);
      
     
      setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
          notification.remove();
        }, 300);
      }, 3000);
    }
  
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes fadeOut {
        from { opacity: 1; transform: translateY(0); }
        to { opacity: 0; transform: translateY(-20px); }
      }
    `;
    document.head.appendChild(style);
  });