document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('signupForm');

    // Função para mostrar notificação
    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            ${message}
            <span class="notification-close">&times;</span>
        `;

        document.body.appendChild(notification);

        // Fecha automaticamente após 5 segundos
        setTimeout(() => {
            notification.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 5000);

        // Fecha ao clicar no X
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        });
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('fullName').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const acceptTerms = document.getElementById('acceptTerms').checked;
        
        // Validações
        if (!name) {
            showNotification('Por favor, insira seu nome completo.', 'error');
            return;
        }

        if (!email.includes('@') || !email.includes('.')) {
            showNotification('Por favor, insira um e-mail válido.', 'error');
            return;
        }

        if (password.length < 6) {
            showNotification('A senha deve ter pelo menos 6 caracteres.', 'error');
            return;
        }

        if (password !== confirmPassword) {
            showNotification('As senhas não coincidem!', 'error');
            return;
        }

        if (!acceptTerms) {
            showNotification('Você precisa aceitar os termos de serviço.', 'error');
            return;
        }

        // Simulação de cadastro bem-sucedido
        showNotification('Cadastro realizado com sucesso! Redirecionando para login...', 'success');
        
        // Armazena os dados do usuário (simulação)
        const userData = {
            name: name,
            email: email,
            password: password // Na prática, nunca armazene senhas em localStorage
        };
        
        localStorage.setItem('userData', JSON.stringify(userData));
        
       
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
    });
});