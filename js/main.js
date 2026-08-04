/* ==========================================
   EDUCORE - JAVASCRIPT PRINCIPAL
   ========================================== */

// ==========================================
// TEMA (MODO ESCURO/CLARO)
// ==========================================

const themeToggle = document.getElementById('themeToggle');

// Verificar tema salvo no localStorage
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    updateThemeIcon();
}

// Adicionar evento de clique ao botão de tema
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        
        // Salvar preferência
        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
        
        updateThemeIcon();
    });
}

// Atualizar ícone do tema
function updateThemeIcon() {
    const isDarkMode = document.body.classList.contains('dark-mode');
    if (themeToggle) {
        themeToggle.textContent = isDarkMode ? '☀️' : '🌙';
    }
}

// ==========================================
// SCROLL SUAVE
// ==========================================

function scrollToFeatures() {
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
        featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// ==========================================
// DASHBOARD
// ==========================================

function showSection(sectionId) {
    // Esconder todas as seções
    const sections = document.querySelectorAll('.section-content');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Mostrar seção selecionada
    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.add('active');
    }

    // Atualizar nav items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
    });

    // Marcar nav item como ativo
    event.target.classList.add('active');

    // Prevenir comportamento padrão
    event.preventDefault();
}

// ==========================================
// LOGOUT
// ==========================================

function logout() {
    // Limpar localStorage
    localStorage.removeItem('usuario');
    localStorage.removeItem('token');
    
    // Redirecionar para home
    window.location.href = '/';
}

// ==========================================
// VERIFICAR AUTENTICAÇÃO
// ==========================================

function verificarAutenticacao() {
    const usuario = localStorage.getItem('usuario');
    
    // Se está na página de dashboard e não está autenticado
    if (window.location.pathname === '/dashboard' && !usuario) {
        window.location.href = '/login';
    }
}

// Verificar autenticação ao carregar
document.addEventListener('DOMContentLoaded', verificarAutenticacao);

// ==========================================
// CARREGAR DADOS DO DASHBOARD
// ==========================================

function carregarDadosDashboard() {
    const usuario = JSON.parse(localStorage.getItem('usuario'));
    
    if (!usuario) return;

    // Carregar disciplinas
    fetch('/api/disciplinas')
        .then(res => res.json())
        .then(disciplinas => {
            document.getElementById('disciplinas-count').textContent = 
                `${disciplinas.length} disciplinas`;
            
            // Carregar lista de disciplinas
            const lista = document.getElementById('disciplinas-list');
            if (lista && disciplinas.length > 0) {
                lista.innerHTML = disciplinas.map(d => `
                    <div class="dashboard-card">
                        <h3>${d.nome}</h3>
                        <p>${d.campus} - ${d.curso}</p>
                        <p style="font-size: 0.9rem; color: #999;">
                            ${d.descricao || 'Sem descrição'}
                        </p>
                    </div>
                `).join('');
            }
        })
        .catch(err => console.error('Erro ao carregar disciplinas:', err));

    // Carregar atividades
    fetch('/api/atividades/1')
        .then(res => res.json())
        .then(atividades => {
            document.getElementById('atividades-count').textContent = 
                `${atividades.length} atividades`;
        })
        .catch(err => console.error('Erro ao carregar atividades:', err));

    // Carregar notificações
    fetch(`/api/notificacoes/${usuario.id}`)
        .then(res => res.json())
        .then(notificacoes => {
            document.getElementById('notificacoes-count').textContent = 
                `${notificacoes.length} notificações`;
        })
        .catch(err => console.error('Erro ao carregar notificações:', err));
}

// Carregar dados ao entrar no dashboard
if (window.location.pathname === '/dashboard') {
    document.addEventListener('DOMContentLoaded', carregarDadosDashboard);
}

// ==========================================
// ANIMAÇÕES
// ==========================================

// Observador para animações de scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1
});

// Animar cards ao entrar na viewport
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.feature-card, .benefit-card, .feature-box');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
});

// ==========================================
// VALIDAÇÃO DE FORMULÁRIOS
// ==========================================

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function validarEmailIFPR(email) {
    return email.endsWith('@ifpr.edu.br');
}

// ==========================================
// CONSOLE LOG
// ==========================================

console.log('%c🎓 EduCore iniciado com sucesso!', 'color: #10b981; font-size: 16px; font-weight: bold;');
console.log('%cVersão: 1.0.0', 'color: #10b981;');
console.log('%cTema: Verde e Branco com Modo Escuro', 'color: #10b981;');
