document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('loginForm');

    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 8px;
            color: white;
            background-color: ${type === 'success' ? '#10b981' : '#ef4444'};
            z-index: 1000;
            animation: fadeIn 0.3s ease-out;
            font-family: 'Inter', sans-serif;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const rememberMe = document.getElementById('rememberMe').checked;
        const loginBtn = form.querySelector('button[type="submit"]');

        loginBtn.disabled = true;
        loginBtn.innerHTML = '<span class="spinner"></span> Entrando...';
        
        // Simulação de login - MODIFICADO PARA EXTRAIR O NOME DO EMAIL
        const storedUser = JSON.parse(localStorage.getItem('userData'));
        
        if (!storedUser) {
            showNotification('Nenhum usuário cadastrado. Por favor, crie uma conta.', 'error');
            loginBtn.disabled = false;
            loginBtn.innerHTML = 'Entrar';
            return;
        }
        
        if (email === storedUser.email && password === storedUser.password) {
            // EXTRAI O NOME DO EMAIL (parte antes do @) e formata
            const userName = email.split('@')[0];
            const formattedName = userName.charAt(0).toUpperCase() + userName.slice(1);
            
            // SALVA O NOME NO LOCALSTORAGE
            localStorage.setItem('currentUserName', formattedName);
            
            showNotification('Login bem-sucedido! Redirecionando...', 'success');
            
            if (rememberMe) {
                localStorage.setItem('isLoggedIn', 'true');
            } else {
                sessionStorage.setItem('isLoggedIn', 'true');
            }
            
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        } else {
            showNotification('E-mail ou senha incorretos.', 'error');
            loginBtn.disabled = false;
            loginBtn.innerHTML = 'Entrar';
        }
    });

    // Adiciona estilos para a animação
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .spinner {
            display: inline-block;
            width: 16px;
            height: 16px;
            border: 2px solid #ffffff;
            border-radius: 50%;
            border-top-color: transparent;
            animation: spin 1s ease-in-out infinite;
            margin-right: 8px;
        }
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
});