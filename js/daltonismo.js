 document.addEventListener('DOMContentLoaded', function() {
            // Elementos do DOM
            const colorblindToggle = document.getElementById('colorblindToggle');
            const logoutBtn = document.getElementById('logout-btn');
            const optionsElement = document.getElementById('accessibilityOptions');
            const modal = document.getElementById('infoModal');
            const modalOverlay = document.getElementById('modalOverlay');
            const closeModal = document.getElementById('closeModal');
            const modalTitle = document.getElementById('modalTitle');
            const modalContent = document.getElementById('modalContent');
            const textZoomSlider = document.getElementById('textZoomSlider');
            const textZoomValue = document.getElementById('textZoomValue');
            const zoomReset = document.getElementById('zoomReset');
            
            // Estado do modo daltônico
            let colorblindMode = 'normal';
            let textZoomLevel = 100;
            
            // Informações sobre os tipos de daltonismo
            const colorblindInfo = {
                normal: {
                    title: 'Visão Normal',
                    content: '<p>A visão normal permite distinguir todas as cores do espectro visível. A maioria das pessoas possui três tipos de cones sensíveis à luz, que respondem à luz vermelha, verde e azul.</p><p>Esta tricromacia normal permite a distinção entre aproximadamente 1 milhão de cores diferentes.</p>'
                },
                protanopia: {
                    title: 'Protanopia',
                    content: '<p>Protanopia é um tipo de daltonismo vermelho-verde onde os cones sensíveis à luz vermelha estão ausentes. Pessoas com protanopia têm dificuldade em distinguir entre tons de vermelho e verde.</p><p><strong>Características:</strong></p><ul><li>Vermelhos aparecem como marrom escuro</li><li>Verdes aparecem como bege</li><li>Roxos podem ser confundidos com azuis</li></ul><p>Aproximadamente 1% dos homens e 0.01% das mulheres têm protanopia.</p>'
                },
                deuteranopia: {
                    title: 'Deuteranopia',
                    content: '<p>Deuteranopia é outro tipo de daltonismo vermelho-verde, onde os cones sensíveis à luz verde estão ausentes. É semelhante à protanopia, mas com diferentes comprimentos de onda afetados.</p><p><strong>Características:</strong></p><ul><li>Dificuldade em distinguir vermelho-verde</li><li>Verdes tendem a parecer avermelhados</li><li>Vermelhos podem parecer mais esverdeados</li></ul><p>É o tipo mais comum de daltonismo, afetando cerca de 6% dos homens e 0.4% das mulheres.</p>'
                },
                tritanopia: {
                    title: 'Tritanopia',
                    content: '<p>Tritanopia é uma forma rara de daltonismo azul-amarelo onde os cones sensíveis à luz azul estão ausentes. Dificulta a distinção entre azul e amarelo, e entre roxo e vermelho.</p><p><strong>Características:</strong></p><ul><li>Azuis aparecem esverdeados</li><li>Amarelos podem parecer violeta claro ou roxo</li><li>Roxos parecem vermelhos escuros</li></ul><p>É muito raro, afetando apenas cerca de 0.01% da população, igualmente entre homens e mulheres.</p>'
                }
            }
            
            // Aplicar zoom de texto
            const applyTextZoom = (level) => {
                const baseSize = 16; // Tamanho base de 16px
                const zoomFactor = level / 100;
                
                // Aplicar zoom aos elementos de texto
                const textElements = document.querySelectorAll('body, p, h1, h2, h3, h4, h5, h6, li, a, span:not(.zoom-value)');
                
                textElements.forEach(el => {
                    // Preservar tamanhos originais se ainda não foram definidos
                    if (!el.dataset.originalSize) {
                        const computedStyle = window.getComputedStyle(el);
                        el.dataset.originalSize = computedStyle.fontSize;
                    }
                    
                    // Converter tamanho original para pixels e aplicar zoom
                    const originalSize = parseFloat(el.dataset.originalSize);
                    const newSize = originalSize * zoomFactor;
                    
                    el.style.fontSize = `${newSize}px`;
                });
                
                // Atualizar controles de interface
                textZoomSlider.value = level;
                textZoomValue.textContent = `${level}%`;
                
                // Salvar preferência
                localStorage.setItem('textZoomLevel', level);
                textZoomLevel = level;
            };
            
            // Resetar zoom de texto
            const resetTextZoom = () => {
                applyTextZoom(100);
            };
            
            // Alternar entre modos de daltonismo
            const toggleColorblindMode = (mode) => {
                // Remover classes anteriores
                document.body.classList.remove(
                    'protanopia-mode', 
                    'deuteranopia-mode', 
                    'tritanopia-mode', 
                    'high-contrast-mode'
                );
                
                // Aplicar o novo modo
                if (mode !== 'normal') {
                    document.body.classList.add(`${mode}-mode`);
                }
                
                colorblindMode = mode;
                updateColorblindToggleText();
                
                // Salvar preferência no localStorage
                localStorage.setItem('colorblindMode', mode);
            };
            
            // Atualizar texto do botão
            const updateColorblindToggleText = () => {
                const modeTexts = {
                    'normal': 'Modo Acessibilidade',
                    'protanopia': 'Protanopia Ativo',
                    'deuteranopia': 'Deuteranopia Ativo',
                    'tritanopia': 'Tritanopia Ativo',
                    'high-contrast-mode': 'Alto Contraste Ativo'
                };
                
                colorblindToggle.querySelector('span').textContent = modeTexts[colorblindMode] || 'Modo Acessibilidade';
            };
            
            // Mostrar informações sobre um tipo de daltonismo
            const showColorblindInfo = (type) => {
                if (colorblindInfo[type]) {
                    modalTitle.textContent = colorblindInfo[type].title;
                    modalContent.innerHTML = colorblindInfo[type].content;
                    modal.style.display = 'block';
                    modalOverlay.style.display = 'block';
                }
            };
            
            // Fechar o modal
            const hideModal = () => {
                modal.style.display = 'none';
                modalOverlay.style.display = 'none';
            };
            
            // Configurar eventos
            colorblindToggle.addEventListener('click', () => {
                optionsElement.style.display = optionsElement.style.display === 'flex' ? 'none' : 'flex';
            });
            
            // Fechar o menu ao clicar fora dele
            document.addEventListener('click', (e) => {
                if (!colorblindToggle.contains(e.target) && !optionsElement.contains(e.target)) {
                    optionsElement.style.display = 'none';
                }
            });
            
            // Configurar botões do menu de acessibilidade
            document.querySelectorAll('.accessibility-options button[data-mode]').forEach(button => {
                button.addEventListener('click', () => {
                    const mode = button.getAttribute('data-mode');
                    toggleColorblindMode(mode);
                });
            });
            
            // Configurar caixas de informação
            document.querySelectorAll('.color-box').forEach(box => {
                box.addEventListener('click', () => {
                    const type = box.getAttribute('data-type');
                    showColorblindInfo(type);
                });
            });
            
            // Fechar modal
            closeModal.addEventListener('click', hideModal);
            modalOverlay.addEventListener('click', hideModal);
            
            // Configurar controles de zoom
            textZoomSlider.addEventListener('input', function() {
                applyTextZoom(parseInt(this.value));
            });
            
            zoomReset.addEventListener('click', resetTextZoom);
            
            // Botão de logout
           
                
        document.getElementById('logout-btn').addEventListener('click', function() {
            window.location.href = '/html/dashboard.html';
        });
            
            // Carregar preferências salvas
            const savedMode = localStorage.getItem('colorblindMode');
            if (savedMode) {
                toggleColorblindMode(savedMode);
            }
            
            const savedZoomLevel = localStorage.getItem('textZoomLevel');
            if (savedZoomLevel) {
                applyTextZoom(parseInt(savedZoomLevel));
            }
            
            // Tecla de atalho para acessibilidade (Alt+Z)
            document.addEventListener('keydown', (e) => {
                if (e.altKey && e.key === 'z') {
                    optionsElement.style.display = optionsElement.style.display === 'flex' ? 'none' : 'flex';
                }
                
                // ESC para fechar modal
                if (e.key === 'Escape') {
                    hideModal();
                }
            });
        }
    );