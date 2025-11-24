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

// Elementos do DOM
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
const sidebarToggle = document.querySelector('.sidebar-toggle');
const sidebar = document.querySelector('.sidebar');

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    createSidebarOverlay();
});

// Configurar a aplicação
function initializeApp() {
    updateCurrentDate();
    setupSidebarToggle();
}

// Criar overlay para fechar sidebar
function createSidebarOverlay() {
    const overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    overlay.addEventListener('click', closeSidebar);
    document.body.appendChild(overlay);
}

// Configurar event listeners
function setupEventListeners() {
    // Tabs
    tabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            switchTab(btn.dataset.tab);
        });
    });
    
    // Formulários de configurações
    const accessibilityForm = document.getElementById('accessibilityForm');
    const notificationsForm = document.getElementById('notificationsForm');
    
    if (accessibilityForm) {
        accessibilityForm.addEventListener('submit', saveAccessibilitySettings);
    }
    
    if (notificationsForm) {
        notificationsForm.addEventListener('submit', saveNotificationSettings);
    }
}

// Configurar sidebar toggle
function setupSidebarToggle() {
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleSidebar();
        });
        
        // Fechar sidebar ao clicar em um link
        const sidebarLinks = sidebar.querySelectorAll('a');
        sidebarLinks.forEach(link => {
            link.addEventListener('click', closeSidebar);
        });
    }
}

// Alternar sidebar
function toggleSidebar() {
    sidebar.classList.toggle('active');
    sidebarToggle.classList.toggle('active');
    document.querySelector('.sidebar-overlay').classList.toggle('active');
    
    // Prevenir scroll do body quando sidebar está aberta
    if (sidebar.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

// Fechar sidebar
function closeSidebar() {
    sidebar.classList.remove('active');
    sidebarToggle.classList.remove('active');
    document.querySelector('.sidebar-overlay').classList.remove('active');
    document.body.style.overflow = '';
}

// Alternar entre abas
function switchTab(tabName) {
    // Atualizar botões da aba
    tabBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    
    // Atualizar conteúdo da aba
    tabContents.forEach(content => {
        content.classList.toggle('active', content.id === tabName);
    });
    
    // Animar a transição
    const activeContent = document.getElementById(tabName);
    if (activeContent) {
        activeContent.style.animation = 'none';
        setTimeout(() => {
            activeContent.style.animation = 'fadeIn 0.3s ease-in';
        }, 10);
    }
}

// Salvar configurações de acessibilidade
function saveAccessibilitySettings(e) {
    e.preventDefault();
    showNotification('Configurações de acessibilidade salvas!', 'success');
}

// Salvar configurações de notificação
function saveNotificationSettings(e) {
    e.preventDefault();
    showNotification('Configurações de notificação salvas!', 'success');
}

// Mostrar notificação
function showNotification(message, type = 'info') {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">&times;</button>
    `;
    
    // Adicionar estilos
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#d4edda' : type === 'error' ? '#f8d7da' : '#d1ecf1'};
        color: ${type === 'success' ? '#155724' : type === 'error' ? '#721c24' : '#0c5460'};
        border: 1px solid ${type === 'success' ? '#c3e6cb' : type === 'error' ? '#f5c6cb' : '#bee5eb'};
        border-radius: 8px;
        z-index: 1001;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: 400px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Remover automaticamente após 5 segundos
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Atualizar data atual
function updateCurrentDate() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    const dateString = now.toLocaleDateString('pt-BR', options);
    const currentDateElement = document.getElementById('current-date');
    if (currentDateElement) {
        currentDateElement.textContent = dateString;
    }
}

// Adicionar animação CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`;
document.head.appendChild(style);