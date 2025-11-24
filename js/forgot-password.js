document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('forgotPasswordForm');

    // Reutilize a mesma função showNotification do signup.js
    function showNotification(message, type = 'success') {
        // ... (o mesmo código da função acima)
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('recoveryEmail').value.trim();
        
        if (!email.includes('@') || !email.includes('.')) {
            showNotification('Por favor, insira um e-mail válido.', 'error');
            return;
        }

       
        showNotification(`Enviamos um link de recuperação para ${email}`, 'success');
        
        // Em uma aplicação real:
        // fetch('/api/forgot-password', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify({ email })
        // })
        // .then(response => response.json())
        // .then(data => {
        //     if (data.success) {
        //         showNotification(data.message || 'E-mail de recuperação enviado', 'success');
        //     } else {
        //         showNotification(data.message || 'Erro ao enviar e-mail', 'error');
        //     }
        // });
    });
});
