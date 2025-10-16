// script.js

// Espera o DOM ser totalmente carregado para executar o script
document.addEventListener('DOMContentLoaded', () => {

    // Seletor de elementos reutilizável
    const $ = (selector) => document.querySelector(selector);
    const $$ = (selector) => document.querySelectorAll(selector);

    // --- FUNCIONALIDADE 1 (Exemplo de aula): Countdown Timer ---
    function initCountdown() {
        const countdownElement = $('#countdown');
        if (!countdownElement) return;

        const launchDate = new Date('2026-07-20T09:00:00Z').getTime();

        const updateTimer = () => {
            const now = new Date().getTime();
            const distance = launchDate - now;

            if (distance < 0) {
                countdownElement.innerHTML = "<div>Lançamento Concluído!</div>";
                clearInterval(interval);
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            $('#days').innerText = String(days).padStart(2, '0');
            $('#hours').innerText = String(hours).padStart(2, '0');
            $('#minutes').innerText = String(minutes).padStart(2, '0');
            $('#seconds').innerText = String(seconds).padStart(2, '0');
        };

        const interval = setInterval(updateTimer, 1000);
        updateTimer();
    }

    // --- FUNCIONALIDADE 2 (Exemplo de aula): Validação de Formulário ---
    function initFormValidation() {
        const form = $('#contact-form');
        if (!form) return;

        form.addEventListener('submit', function(event) {
            event.preventDefault();
            let isValid = true;
            
            const name = $('#name');
            const email = $('#email');
            const message = $('#message');
            
            // Valida Nome
            if (name.value.trim() === '') {
                showError(name, 'O nome é obrigatório.');
                isValid = false;
            } else {
                clearError(name);
            }

            // Valida Email
            if (email.value.trim() === '') {
                showError(email, 'O e-mail é obrigatório.');
                isValid = false;
            } else if (!isValidEmail(email.value)) {
                showError(email, 'Por favor, insira um e-mail válido.');
                isValid = false;
            } else {
                clearError(email);
            }
            
            // Valida Mensagem
            if (message.value.trim() === '') {
                showError(message, 'A mensagem não pode estar em branco.');
                isValid = false;
            } else {
                clearError(message);
            }

            // Submissão
            const formStatus = $('#form-status');
            if (isValid) {
                formStatus.textContent = 'Mensagem enviada com sucesso! (Simulação)';
                formStatus.style.color = 'lime';
                form.reset();
            } else {
                formStatus.textContent = 'Por favor, corrija os erros acima.';
                formStatus.style.color = 'red';
            }
        });

        function showError(input, message) {
            const formGroup = input.parentElement;
            const error = formGroup.querySelector('.error-message');
            input.classList.add('error');
            error.textContent = message;
            error.style.display = 'block';
        }

        function clearError(input) {
            const formGroup = input.parentElement;
            const error = formGroup.querySelector('.error-message');
            input.classList.remove('error');
            error.style.display = 'none';
        }

        function isValidEmail(email) {
            const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
            return re.test(String(email).toLowerCase());
        }
    }

    // --- FUNCIONALIDADE 3 (Exemplo de aula): Manipulação de DOM (Diário de Bordo) ---
    const initialLogEntries = [
        { date: 'Sol 354', title: 'Análise de Amostra de Rocha Concluída', content: 'Os resultados da amostra de rocha "Hadfield" indicam alta concentração de hematita, sugerindo um passado aquoso. Mais análises são necessárias.' },
        { date: 'Sol 352', title: 'Manutenção do Painel Solar', content: 'Tempestade de poeira de baixa intensidade cobriu os painéis. A limpeza foi realizada com sucesso pelo braço robótico. Eficiência energética restaurada para 98%.' },
        { date: 'Sol 350', title: 'Primeira Colheita do Biodomo', content: 'A primeira colheita de alface e rabanetes foi um sucesso. Um grande marco para a autossuficiência da colônia.' }
    ];

    function renderLogEntries(entries) {
        const logContainer = $('#log-container');
        if (!logContainer) return;

        entries.forEach(entry => {
            const entryElement = document.createElement('div');
            entryElement.className = 'log-entry';
            entryElement.innerHTML = `
                <p class="log-date">${entry.date}</p>
                <h4>${entry.title}</h4>
                <p>${entry.content}</p>
            `;
            logContainer.appendChild(entryElement);
        });
    }

    // --- FUNCIONALIDADE 4 (Exemplo de aula): Event Listeners (Controle do Rover) ---
    function initRoverControls() {
        const rover = $('#rover-image');
        if (!rover) return;

        $('#rover-left').addEventListener('click', () => rover.style.left = '10%');
        $('#rover-center').addEventListener('click', () => rover.style.left = '50%');
        $('#rover-right').addEventListener('click', () => rover.style.left = '90%');
    }

    // --- FUNCIONALIDADE 5 (Exemplo de aula): Navegação Ativa com Scroll ---
    function initActiveNavOnScroll() {
        const sections = $$('.content-section');
        const navLinks = $$('.main-nav a');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href').substring(1) === entry.target.id) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, { rootMargin: '-30% 0px -70% 0px' });

        sections.forEach(section => observer.observe(section));
    }

    // --- FUNCIONALIDADE 6 (Extra): Galeria de Imagens com Modal ---
    function initGalleryModal() {
        const modal = $('#gallery-modal');
        const modalImg = $('#modal-image');
        const captionText = $('#caption');
        if (!modal) return;
        
        $$('.gallery-item').forEach(item => {
            item.addEventListener('click', function() {
                modal.style.display = "block";
                modalImg.src = this.src;
                captionText.innerHTML = this.alt;
            });
        });

        $('.close-modal').addEventListener('click', () => {
            modal.style.display = "none";
        });
        
        window.addEventListener('click', (event) => {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        });
    }

    // --- FUNCIONALIDADE 7 (Extra): Filtro de Busca para Diário de Bordo ---
    function initLogSearch() {
        const searchInput = $('#log-search');
        if (!searchInput) return;

        searchInput.addEventListener('keyup', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const logEntries = $$('.log-entry');
            logEntries.forEach(entry => {
                const text = entry.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    entry.style.display = 'block';
                } else {
                    entry.style.display = 'none';
                }
            });
        });
    }

    // --- FUNCIONALIDADE 8 (Extra): Botão "Voltar ao Topo" ---
    function initBackToTopButton() {
        const backToTopButton = $('#back-to-top');
        if (!backToTopButton) return;
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopButton.style.display = 'block';
            } else {
                backToTopButton.style.display = 'none';
            }
        });
        
        backToTopButton.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // --- FUNCIONALIDADE 9 (Extra): Alternador de Tema (Dark/Light) com LocalStorage ---
    function initThemeToggler() {
        const themeToggleButton = $('#theme-toggle');
        if (!themeToggleButton) return;
        
        // Verifica preferência salva no carregamento da página
        if (localStorage.getItem('theme') === 'light') {
            document.body.classList.add('light-mode');
        }

        themeToggleButton.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            
            // Salva a preferência no LocalStorage
            if (document.body.classList.contains('light-mode')) {
                localStorage.setItem('theme', 'light');
            } else {
                localStorage.setItem('theme', 'dark');
                localStorage.removeItem('theme');
            }
        });
    }

    // --- FUNCIONALIDADE 10 (Extra): Carregar Mais Conteúdo com Fetch (Simulação) ---
    function initLoadMoreLogs() {
        const loadMoreButton = $('#load-more-logs');
        if (!loadMoreButton) return;
        
        let loadCount = 0;
        
        loadMoreButton.addEventListener('click', () => {
            if(loadCount > 0) {
                loadMoreButton.textContent = "Nenhuma entrada nova";
                loadMoreButton.disabled = true;
                return;
            }
            
            // Simulação de fetch de um JSON local ou API
            const moreLogEntries = [
                { date: 'Sol 348', title: 'Fenômeno Atmosférico Incomum', content: 'Detectamos nuvens de gelo de dióxido de carbono a uma altitude mais baixa do que o esperado. Dados estão sendo enviados para a Terra para análise.' },
                { date: 'Sol 345', title: 'Calibração do Espectrômetro', content: 'Realizada a calibração de rotina do espectrômetro do rover. Todos os sistemas operam dentro dos parâmetros nominais.' }
            ];
            
            renderLogEntries(moreLogEntries);
            loadMoreButton.textContent = "Carregado!";
            loadMoreButton.disabled = true;
            loadCount++;
        });
    }

    // --- Inicialização de todas as funções ---
    initCountdown();

    initFormValidation();

    renderLogEntries(initialLogEntries); // Renderiza as entradas iniciais

    initRoverControls();

    initActiveNavOnScroll();

    initGalleryModal();

    initLogSearch();

    initBackToTopButton();

    initThemeToggler();
    
    initLoadMoreLogs();
});