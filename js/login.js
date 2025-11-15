document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('loginForm');

    
    function showNotification(message, type = 'success') {
       
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const rememberMe = document.getElementById('rememberMe').checked;
        const loginBtn = loginForm.querySelector('button[type="submit"]');

        loginBtn.disabled = true;

        loginBtn.innerHTML = '<span class="spinner"></span> Entrando...';
        
        
        const storedUser = JSON.parse(localStorage.getItem('userData'));
        
        if (!storedUser) {
            showNotification('Nenhum usuário cadastrado. Por favor, crie uma conta.', 'error');
            return;
        }
        
        
        if (email === storedUser.email && password === storedUser.password) {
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
        }
    });
});