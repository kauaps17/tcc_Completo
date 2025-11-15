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


// Base de dados de alimentos com valores nutricionais por 100g/ml
const foodDatabase = {
    "arroz": { name: "Arroz branco cozido", calories: 130, protein: 2.7, carbs: 28, fat: 0.3 },
    "feijao": { name: "Feijão preto cozido", calories: 132, protein: 8.7, carbs: 23.7, fat: 0.5 },
    "frango": { name: "Peito de frango grelhado", calories: 165, protein: 31, carbs: 0, fat: 3.6 },
    "ovo": { name: "Ovo cozido", calories: 155, protein: 13, carbs: 1.1, fat: 11 },
    "pao": { name: "Pão francês", calories: 300, protein: 8, carbs: 58, fat: 3.5 },
    "leite": { name: "Leite integral", calories: 61, protein: 3.2, carbs: 4.8, fat: 3.3 },
    "banana": { name: "Banana", calories: 89, protein: 1.1, carbs: 22.8, fat: 0.3 },
    "maca": { name: "Maçã", calories: 52, protein: 0.3, carbs: 13.8, fat: 0.2 },
    "batata": { name: "Batata cozida", calories: 86, protein: 1.7, carbs: 20, fat: 0.1 },
    "carne": { name: "Carne bovina magra", calories: 250, protein: 26, carbs: 0, fat: 15 },
    "queijo": { name: "Queijo mussarela", calories: 280, protein: 22, carbs: 2, fat: 22 },
    "aveia": { name: "Aveia em flocos", calories: 389, protein: 13, carbs: 66, fat: 7 },
    "iogurte": { name: "Iogurte natural", calories: 61, protein: 3.5, carbs: 4.7, fat: 3.3 },
    "salmao": { name: "Salmão grelhado", calories: 206, protein: 22, carbs: 0, fat: 13 }
};

// Array para armazenar as refeições registradas
let meals = [];

// Elementos do DOM
const mealOptions = document.querySelectorAll('.meal-option');
const foodSelect = document.getElementById('food-select');
const quantityInput = document.getElementById('quantity');
const customFoodInput = document.getElementById('custom-food');
const customCaloriesInput = document.getElementById('custom-calories');
const customProteinInput = document.getElementById('custom-protein');
const customCarbsInput = document.getElementById('custom-carbs');
const customFatInput = document.getElementById('custom-fat');
const nutritionResults = document.getElementById('nutrition-results');
const resultCalories = document.getElementById('result-calories');
const resultProtein = document.getElementById('result-protein');
const resultCarbs = document.getElementById('result-carbs');
const resultFat = document.getElementById('result-fat');
const registerBtn = document.getElementById('register-btn');
const historyList = document.getElementById('history-list');
const emptyHistory = document.getElementById('empty-history');

// Seleção do tipo de refeição
mealOptions.forEach(option => {
    option.addEventListener('click', () => {
        mealOptions.forEach(opt => opt.classList.remove('selected'));
        option.classList.add('selected');
    });
});

// Calcular nutrientes quando alimento ou quantidade mudar
foodSelect.addEventListener('change', calculateNutrition);
quantityInput.addEventListener('input', calculateNutrition);
customFoodInput.addEventListener('input', handleCustomFood);
customCaloriesInput.addEventListener('input', calculateCustomNutrition);
customProteinInput.addEventListener('input', calculateCustomNutrition);
customCarbsInput.addEventListener('input', calculateCustomNutrition);
customFatInput.addEventListener('input', calculateCustomNutrition);

// Função para calcular valores nutricionais
function calculateNutrition() {
    const selectedFood = foodSelect.value;
    const quantity = parseFloat(quantityInput.value) || 0;
    
    if (!selectedFood || quantity <= 0) {
        nutritionResults.style.display = 'none';
        return;
    }
    
    const food = foodDatabase[selectedFood];
    const factor = quantity / 100;
    
    resultCalories.textContent = Math.round(food.calories * factor);
    resultProtein.textContent = (food.protein * factor).toFixed(1);
    resultCarbs.textContent = (food.carbs * factor).toFixed(1);
    resultFat.textContent = (food.fat * factor).toFixed(1);
    
    nutritionResults.style.display = 'block';
}

// Função para lidar com alimento personalizado
function handleCustomFood() {
    if (customFoodInput.value) {
        foodSelect.value = '';
        calculateCustomNutrition();
    }
}

// Função para calcular nutrientes de alimento personalizado
function calculateCustomNutrition() {
    const quantity = parseFloat(quantityInput.value) || 0;
    const calories = parseFloat(customCaloriesInput.value) || 0;
    const protein = parseFloat(customProteinInput.value) || 0;
    const carbs = parseFloat(customCarbsInput.value) || 0;
    const fat = parseFloat(customFatInput.value) || 0;
    
    if (quantity <= 0 || (!calories && !protein && !carbs && !fat)) {
        nutritionResults.style.display = 'none';
        return;
    }
    
    const factor = quantity / 100;
    
    resultCalories.textContent = Math.round(calories * factor);
    resultProtein.textContent = (protein * factor).toFixed(1);
    resultCarbs.textContent = (carbs * factor).toFixed(1);
    resultFat.textContent = (fat * factor).toFixed(1);
    
    nutritionResults.style.display = 'block';
}

// Função para registrar uma nova refeição
function registerMeal() {
    const date = document.getElementById('date').value;
    const selectedMeal = document.querySelector('.meal-option.selected').textContent;
    const quantity = parseFloat(quantityInput.value) || 0;
    const notes = document.getElementById('notes').value;
    
    let foodName, calories, protein, carbs, fat;
    
    // Verificar se está usando alimento pré-definido ou personalizado
    if (foodSelect.value) {
        const food = foodDatabase[foodSelect.value];
        const factor = quantity / 100;
        
        foodName = food.name;
        calories = Math.round(food.calories * factor);
        protein = food.protein * factor;
        carbs = food.carbs * factor;
        fat = food.fat * factor;
    } else if (customFoodInput.value) {
        const factor = quantity / 100;
        
        foodName = customFoodInput.value;
        calories = Math.round((parseFloat(customCaloriesInput.value) || 0) * factor);
        protein = (parseFloat(customProteinInput.value) || 0) * factor;
        carbs = (parseFloat(customCarbsInput.value) || 0) * factor;
        fat = (parseFloat(customFatInput.value) || 0) * factor;
    } else {
        alert('Por favor, selecione um alimento ou adicione um alimento personalizado.');
        return;
    }
    
    if (!foodName || quantity <= 0) {
        alert('Por favor, preencha os campos obrigatórios.');
        return;
    }
    
    // Criar objeto da refeição
    const meal = {
        id: Date.now(), // ID único baseado no timestamp
        date: date,
        type: selectedMeal,
        food: foodName,
        quantity: quantity,
        calories: calories,
        protein: protein,
        carbs: carbs,
        fat: fat,
        notes: notes
    };
    
    // Adicionar ao array de refeições
    meals.push(meal);
    
    // Atualizar a interface
    updateHistory();
    
    // Limpar formulário
    clearForm();
    
    // Feedback visual
    alert(`Refeição "${foodName}" (${selectedMeal}) registrada com sucesso!`);
}

// Função para atualizar o histórico
function updateHistory() {
    // Limpar lista atual
    historyList.innerHTML = '';
    
    // Verificar se há refeições
    if (meals.length === 0) {
        emptyHistory.style.display = 'block';
        return;
    }
    
    // Esconder mensagem de histórico vazio
    emptyHistory.style.display = 'none';
    
    // Agrupar refeições por data
    const mealsByDate = {};
    meals.forEach(meal => {
        if (!mealsByDate[meal.date]) {
            mealsByDate[meal.date] = [];
        }
        mealsByDate[meal.date].push(meal);
    });
    
    // Adicionar cada data ao histórico
    Object.keys(mealsByDate).sort().reverse().forEach(date => {
        const dateHeader = document.createElement('div');
        dateHeader.className = 'history-date';
        dateHeader.innerHTML = `<h3>${formatDate(date)}</h3>`;
        historyList.appendChild(dateHeader);
        
        // Calcular totais do dia
        const dailyMeals = mealsByDate[date];
        const dailyTotal = calculateDailyTotal(dailyMeals);
        
        const dailySummary = document.createElement('div');
        dailySummary.className = 'daily-summary';
        dailySummary.innerHTML = `
            <div class="summary-item">
                <span>Total do dia:</span>
                <span>${dailyTotal.calories} kcal</span>
            </div>
            <div class="summary-item">
                <span>Proteínas:</span>
                <span>${dailyTotal.protein.toFixed(1)}g</span>
            </div>
            <div class="summary-item">
                <span>Carboidratos:</span>
                <span>${dailyTotal.carbs.toFixed(1)}g</span>
            </div>
            <div class="summary-item summary-total">
                <span>Gorduras:</span>
                <span>${dailyTotal.fat.toFixed(1)}g</span>
            </div>
        `;
        historyList.appendChild(dailySummary);
        
        // Adicionar cada refeição do dia
        dailyMeals.forEach(meal => {
            const mealElement = document.createElement('div');
            mealElement.className = 'history-item';
            mealElement.innerHTML = `
                <div class="meal-header">
                    <span class="meal-title">${meal.type}: ${meal.food}</span>
                    <span class="meal-date">${meal.quantity}g</span>
                </div>
                <div class="meal-details">
                    ${meal.notes ? `<div><strong>Observações:</strong> ${meal.notes}</div>` : ''}
                </div>
                <div class="nutrition-summary">
                    <div><strong>Calorias:</strong> <span class="nutrition-value">${meal.calories} kcal</span></div>
                    <div><strong>Proteínas:</strong> <span class="nutrition-value">${meal.protein.toFixed(1)}g</span></div>
                    <div><strong>Carboidratos:</strong> <span class="nutrition-value">${meal.carbs.toFixed(1)}g</span></div>
                    <div><strong>Gorduras:</strong> <span class="nutrition-value">${meal.fat.toFixed(1)}g</span></div>
                </div>
                <button class="delete-btn" data-id="${meal.id}">Excluir</button>
            `;
            
            historyList.appendChild(mealElement);
        });
    });
    
    // Adicionar event listeners aos botões de exclusão
    document.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', function() {
            const mealId = parseInt(this.getAttribute('data-id'));
            deleteMeal(mealId);
        });
    });
}

// Função para calcular totais diários
function calculateDailyTotal(dailyMeals) {
    return dailyMeals.reduce((total, meal) => {
        total.calories += meal.calories;
        total.protein += meal.protein;
        total.carbs += meal.carbs;
        total.fat += meal.fat;
        return total;
    }, { calories: 0, protein: 0, carbs: 0, fat: 0 });
}

// Função para excluir uma refeição
function deleteMeal(mealId) {
    if (confirm('Tem certeza que deseja excluir esta refeição?')) {
        meals = meals.filter(meal => meal.id !== mealId);
        updateHistory();
    }
}

// Função para limpar o formulário
function clearForm() {
    foodSelect.value = '';
    quantityInput.value = '100';
    customFoodInput.value = '';
    customCaloriesInput.value = '';
    customProteinInput.value = '';
    customCarbsInput.value = '';
    customFatInput.value = '';
    document.getElementById('notes').value = '';
    nutritionResults.style.display = 'none';
}

// Função para formatar a data no formato brasileiro
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

// Event listener para o botão de registro
registerBtn.addEventListener('click', registerMeal);

// Inicializar a interface
updateHistory();