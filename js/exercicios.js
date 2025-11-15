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
    // Elementos do DOM
    const form = document.getElementById('exercise-form');
    const exerciseList = document.getElementById('exercise-list');
    const emptyHistory = document.getElementById('empty-history');
    const addSampleData = document.getElementById('add-sample-data');
    
    // Elementos de estatísticas
    const totalWorkouts = document.getElementById('total-workouts');
    const totalMinutes = document.getElementById('total-minutes');
    const caloriesBurned = document.getElementById('calories-burned');
    
    // Array para armazenar os exercícios
    let exercises = JSON.parse(localStorage.getItem('exercises')) || [];
    
    // Tabela de MET (Equivalentes Metabólicos)
    const metValues = {
        running: { light: 6, moderate: 8, vigorous: 10 },
        walking: { light: 3, moderate: 4, vigorous: 5 },
        cycling: { light: 4, moderate: 6, vigorous: 8 },
        swimming: { light: 5, moderate: 7, vigorous: 10 },
        weight: { light: 3, moderate: 5, vigorous: 7 },
        yoga: { light: 2, moderate: 3, vigorous: 4 }
    };
    
    // Inicializar
    updateStats();
    renderExerciseList();
    
    // Configurar data padrão para hoje
    document.getElementById('exercise-date').valueAsDate = new Date();
    
    // Evento de submit do formulário
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const type = document.getElementById('exercise-type').value;
        const duration = parseInt(document.getElementById('exercise-duration').value);
        const date = document.getElementById('exercise-date').value;
        const intensity = document.getElementById('exercise-intensity').value;
        const weight = parseFloat(document.getElementById('user-weight').value) || 70;
        
        const exercise = {
            id: Date.now(),
            type,
            duration,
            date,
            intensity,
            weight,
            calories: calculateCaloriesBurned(type, intensity, duration, weight)
        };
        
        exercises.push(exercise);
        saveExercises();
        renderExerciseList();
        updateStats();
        form.reset();
        document.getElementById('exercise-date').valueAsDate = new Date();
    });
    
    // Adicionar dados de exemplo
    addSampleData.addEventListener('click', function() {
        const weight = parseFloat(document.getElementById('user-weight').value) || 70;
        const sampleExercises = [
            {id: 1, type: 'running', duration: 45, date: getDateString(-2), intensity: 'moderate', weight, calories: calculateCaloriesBurned('running', 'moderate', 45, weight)},
            {id: 2, type: 'walking', duration: 30, date: getDateString(-1), intensity: 'light', weight, calories: calculateCaloriesBurned('walking', 'light', 30, weight)},
            {id: 3, type: 'cycling', duration: 60, date: getDateString(0), intensity: 'vigorous', weight, calories: calculateCaloriesBurned('cycling', 'vigorous', 60, weight)}
        ];
        
        exercises = sampleExercises;
        saveExercises();
        renderExerciseList();
        updateStats();
    });
    
    // Função para renderizar a lista de exercícios
    function renderExerciseList() {
        if (exercises.length === 0) {
            emptyHistory.style.display = 'block';
            exerciseList.style.display = 'none';
        } else {
            emptyHistory.style.display = 'none';
            exerciseList.style.display = 'block';
            
            exerciseList.innerHTML = '';
            
            const typeNames = {
                running: 'Corrida',
                walking: 'Caminhada',
                cycling: 'Ciclismo',
                swimming: 'Natação',
                weight: 'Musculação',
                yoga: 'Yoga'
            };
            
            const intensityNames = {
                light: 'Leve',
                moderate: 'Moderada',
                vigorous: 'Intensa'
            };
            
            exercises.forEach(exercise => {
                const li = document.createElement('li');
                
                li.innerHTML = `
                    <span>
                        <strong>${typeNames[exercise.type] || exercise.type}</strong> - 
                        ${exercise.duration} min (${intensityNames[exercise.intensity] || exercise.intensity})
                    </span>
                    <span>${formatDate(exercise.date)}</span>
                    <span>${exercise.calories ? exercise.calories.toFixed(0) + ' cal' : ''}</span>
                    <button class="delete-btn" data-id="${exercise.id}">×</button>
                `;
                
                exerciseList.appendChild(li);
            });
            
            // Adicionar eventos aos botões de deletar
            document.querySelectorAll('.delete-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const id = parseInt(this.getAttribute('data-id'));
                    exercises = exercises.filter(ex => ex.id !== id);
                    saveExercises();
                    renderExerciseList();
                    updateStats();
                });
            });
        }
    }
    
    // Atualizar estatísticas
    function updateStats() {
        const total = exercises.length;
        const minutes = exercises.reduce((sum, ex) => sum + ex.duration, 0);
        const calories = exercises.reduce((sum, ex) => sum + (ex.calories || 0), 0);
        
        totalWorkouts.textContent = total;
        totalMinutes.textContent = minutes;
        caloriesBurned.textContent = calories.toFixed(0);
    }
    
    // Salvar no localStorage
    function saveExercises() {
        localStorage.setItem('exercises', JSON.stringify(exercises));
    }
    
    // Função para calcular calorias queimadas
    function calculateCaloriesBurned(activity, intensity, duration, weight) {
        const met = metValues[activity]?.[intensity] || metValues[activity]?.moderate || 3;
        return met * weight * (duration / 60);
    }
    
    // Funções auxiliares
    function formatDate(dateString) {
        const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
        return new Date(dateString).toLocaleDateString('pt-BR', options);
    }
    
    function getDateString(daysOffset) {
        const date = new Date();
        date.setDate(date.getDate() + daysOffset);
        return date.toISOString().split('T')[0];
    }
    
    // Botão de sair/voltar ao dashboard
    document.getElementById('logout-btn').addEventListener('click', function() {
        window.location.href = '/html/dashboard.html';
    });
});