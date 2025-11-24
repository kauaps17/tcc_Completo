// Elementos do DOM
const editToggleBtn = document.getElementById('edit-toggle-btn');
const profileForm = document.getElementById('profile-form');
const saveBtn = document.getElementById('save-btn');
const cancelBtn = document.getElementById('cancel-btn');
const profilePic = document.getElementById('profile-pic');
const changePhotoBtn = document.getElementById('change-photo-btn');
const photoUpload = document.getElementById('photo-upload');
const profileName = document.getElementById('profile-name');
const successModal = document.getElementById('success-modal');
const modalOkBtn = document.getElementById('modal-ok-btn');
const closeModal = document.querySelector('.close');

// Chaves para localStorage
const STORAGE_KEYS = {
    PROFILE_DATA: 'userProfileData',
    PROFILE_PHOTO: 'userProfilePhoto'
};

// Dados padrão do usuário
const defaultUserData = {
    name: "Usuário",
    email: "usuario@etec.sp.gov.br",
    phone: "(**) *****-****",
    location: "",
    bio: ""
};

// Estado inicial
let originalValues = {};
let isEditing = false;

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    loadUserData();
    setupEventListeners();
});

// Configurar event listeners
function setupEventListeners() {
    editToggleBtn.addEventListener('click', toggleEditing);
    saveBtn.addEventListener('click', saveChanges);
    cancelBtn.addEventListener('click', cancelEditing);
    changePhotoBtn.addEventListener('click', triggerPhotoUpload);
    photoUpload.addEventListener('change', handlePhotoUpload);
    modalOkBtn.addEventListener('click', closeSuccessModal);
    closeModal.addEventListener('click', closeSuccessModal);
    
    // Fechar modal clicando fora
    window.addEventListener('click', function(event) {
        if (event.target === successModal) {
            closeSuccessModal();
        }
    });
}

// Carregar dados do usuário
function loadUserData() {
    const savedData = localStorage.getItem(STORAGE_KEYS.PROFILE_DATA);
    const savedPhoto = localStorage.getItem(STORAGE_KEYS.PROFILE_PHOTO);
    
    let userData;
    
    if (savedData) {
        userData = JSON.parse(savedData);
    } else {
        userData = defaultUserData;
        // Salvar dados padrão no localStorage
        saveToLocalStorage(userData, null);
    }
    
    // Preencher formulário com dados
    document.getElementById('name').value = userData.name;
    document.getElementById('email').value = userData.email;
    document.getElementById('phone').value = userData.phone;
    document.getElementById('location').value = userData.location;
    document.getElementById('bio').value = userData.bio;
    
    // Atualizar nome no cabeçalho
    profileName.textContent = userData.name;
    
    // Carregar foto se existir
    if (savedPhoto) {
        profilePic.src = savedPhoto;
    }
    
    // Salvar valores originais
    originalValues = { ...userData };
}

// Alternar modo de edição
function toggleEditing() {
    if (!isEditing) {
        enableEditing();
    } else {
        disableEditing();
    }
}

// Habilitar edição
function enableEditing() {
    isEditing = true;
    
    // Salvar valores atuais como originais
    originalValues = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        location: document.getElementById('location').value,
        bio: document.getElementById('bio').value
    };
    
    // Habilitar campos
    const inputs = profileForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.disabled = false;
    });
    
    // Atualizar UI
    profileForm.classList.add('editing');
    editToggleBtn.textContent = 'Visualizar Perfil';
    saveBtn.disabled = false;
    cancelBtn.disabled = false;
    
    // Focar no primeiro campo
    document.getElementById('name').focus();
}

// Desabilitar edição
function disableEditing() {
    isEditing = false;
    
    // Desabilitar campos
    const inputs = profileForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.disabled = true;
    });
    
    // Atualizar UI
    profileForm.classList.remove('editing');
    editToggleBtn.textContent = 'Editar Perfil';
    saveBtn.disabled = true;
    cancelBtn.disabled = true;
}

// Salvar alterações
async function saveChanges() {
    // Validar formulário
    if (!validateForm()) {
        return;
    }
    
    // Mostrar estado de carregamento
    setLoadingState(true);
    
    try {
        // Coletar dados do formulário
        const userData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            location: document.getElementById('location').value,
            bio: document.getElementById('bio').value,
            lastUpdated: new Date().toISOString()
        };
        
        // Salvar no localStorage
        await saveToLocalStorage(userData, profilePic.src);
        
        // Atualizar nome no cabeçalho
        profileName.textContent = userData.name;
        
        // Atualizar valores originais
        originalValues = { ...userData };
        
        // Sair do modo de edição
        disableEditing();
        
        // Mostrar mensagem de sucesso
        showSuccessModal();
        
    } catch (error) {
        console.error('Erro ao salvar dados:', error);
        alert('Erro ao salvar alterações. Tente novamente.');
    } finally {
        setLoadingState(false);
    }
}

// Salvar no localStorage (simula uma requisição assíncrona)
function saveToLocalStorage(userData, photoData) {
    return new Promise((resolve, reject) => {
        try {
            // Simular delay de rede
            setTimeout(() => {
                localStorage.setItem(STORAGE_KEYS.PROFILE_DATA, JSON.stringify(userData));
                
                if (photoData) {
                    localStorage.setItem(STORAGE_KEYS.PROFILE_PHOTO, photoData);
                }
                
                resolve();
            }, 800);
        } catch (error) {
            reject(error);
        }
    });
}

// Cancelar edição
function cancelEditing() {
    // Restaurar valores originais
    document.getElementById('name').value = originalValues.name;
    document.getElementById('email').value = originalValues.email;
    document.getElementById('phone').value = originalValues.phone;
    document.getElementById('location').value = originalValues.location;
    document.getElementById('bio').value = originalValues.bio;
    
    // Sair do modo de edição
    disableEditing();
}

// Upload de foto
function triggerPhotoUpload() {
    photoUpload.click();
}

function handlePhotoUpload(e) {
    const file = e.target.files[0];
    if (file) {
        // Validar tipo de arquivo
        if (!file.type.startsWith('image/')) {
            alert('Por favor, selecione um arquivo de imagem.');
            return;
        }
        
        // Validar tamanho do arquivo (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            alert('A imagem deve ter no máximo 5MB.');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(event) {
            profilePic.src = event.target.result;
            
            // Salvar automaticamente a nova foto
            savePhotoToStorage(event.target.result);
        };
        reader.readAsDataURL(file);
    }
}

// Salvar foto no storage
function savePhotoToStorage(photoData) {
    try {
        localStorage.setItem(STORAGE_KEYS.PROFILE_PHOTO, photoData);
        console.log('Foto de perfil atualizada e salva.');
    } catch (error) {
        console.error('Erro ao salvar foto:', error);
        alert('Erro ao salvar a foto. Tente novamente.');
    }
}

// Validação do formulário
function validateForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    
    // Validar nome
    if (name === '') {
        alert('Por favor, insira seu nome.');
        document.getElementById('name').focus();
        return false;
    }
    
    // Validação de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Por favor, insira um email válido.');
        document.getElementById('email').focus();
        return false;
    }
    
    // Validação de telefone
    const phoneRegex = /^[0-9()\-\s+]+$/;
    if (phone && !phoneRegex.test(phone)) {
        alert('Por favor, insira um telefone válido.');
        document.getElementById('phone').focus();
        return false;
    }
    
    return true;
}

// Estado de carregamento
function setLoadingState(loading) {
    if (loading) {
        profileForm.classList.add('loading');
        saveBtn.classList.add('saving');
        saveBtn.textContent = 'Salvando...';
        saveBtn.disabled = true;
    } else {
        profileForm.classList.remove('loading');
        saveBtn.classList.remove('saving');
        saveBtn.textContent = 'Salvar Alterações';
        saveBtn.disabled = !isEditing;
    }
}

// Modal de sucesso
function showSuccessModal() {
    successModal.style.display = 'block';
}

function closeSuccessModal() {
    successModal.style.display = 'none';
}

// Exportar dados do perfil (opcional - para backup)
function exportProfileData() {
    const userData = localStorage.getItem(STORAGE_KEYS.PROFILE_DATA);
    if (userData) {
        const dataStr = JSON.stringify(JSON.parse(userData), null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const exportFileDefaultName = 'perfil_usuario.json';
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
    }
}

// Limpar dados (para teste/debug)
function clearProfileData() {
    if (confirm('Tem certeza que deseja limpar todos os dados do perfil?')) {
        localStorage.removeItem(STORAGE_KEYS.PROFILE_DATA);
        localStorage.removeItem(STORAGE_KEYS.PROFILE_PHOTO);
        location.reload();
    }
}

// Adicionar estas funções ao objeto global para debug (opcional)
window.exportProfileData = exportProfileData;
window.clearProfileData = clearProfileData;