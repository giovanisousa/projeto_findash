// ========================================
// INICIALIZAÇÃO DOS GRÁFICOS COM CHART.JS
// ========================================

// Configuração de cores para os gráficos
const chartColors = {
    primary: '#6366f1',
    secondary: '#8b5cf6',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    info: '#3b82f6',
    purple: '#a855f7',
    pink: '#ec4899',
    orange: '#f97316'
};

// Configuração padrão para todos os gráficos
Chart.defaults.color = '#94a3b8';
Chart.defaults.borderColor = '#334155';
Chart.defaults.font.family = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";

// ========================================
// GRÁFICO DE VENDAS MENSAIS (Linha)
// ========================================
const salesChartCtx = document.getElementById('salesChart').getContext('2d');
const salesChart = new Chart(salesChartCtx, {
    type: 'line',
    data: {
        labels: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho'],
        datasets: [
            {
                label: 'Vendas 2025',
                data: [45000, 52000, 48000, 62000, 58000, 71000],
                borderColor: chartColors.primary,
                backgroundColor: function(context) {
                    const ctx = context.chart.ctx;
                    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
                    gradient.addColorStop(0, 'rgba(99, 102, 241, 0.3)');
                    gradient.addColorStop(1, 'rgba(99, 102, 241, 0)');
                    return gradient;
                },
                fill: true,
                tension: 0.4,
                borderWidth: 3,
                pointRadius: 5,
                pointBackgroundColor: chartColors.primary,
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointHoverRadius: 7,
                pointHoverBackgroundColor: chartColors.primary,
                pointHoverBorderColor: '#fff',
                pointHoverBorderWidth: 3
            },
            {
                label: 'Vendas 2024',
                data: [38000, 41000, 42000, 48000, 46000, 52000],
                borderColor: chartColors.secondary,
                backgroundColor: function(context) {
                    const ctx = context.chart.ctx;
                    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
                    gradient.addColorStop(0, 'rgba(139, 92, 246, 0.2)');
                    gradient.addColorStop(1, 'rgba(139, 92, 246, 0)');
                    return gradient;
                },
                fill: true,
                tension: 0.4,
                borderWidth: 2,
                pointRadius: 4,
                pointBackgroundColor: chartColors.secondary,
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointHoverRadius: 6,
                pointHoverBackgroundColor: chartColors.secondary,
                pointHoverBorderColor: '#fff',
                pointHoverBorderWidth: 2,
                borderDash: [5, 5]
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                display: true,
                position: 'top',
                labels: {
                    padding: 20,
                    usePointStyle: true,
                    font: {
                        size: 13,
                        weight: '600'
                    }
                }
            },
            tooltip: {
                backgroundColor: '#1e293b',
                titleColor: '#f1f5f9',
                bodyColor: '#94a3b8',
                borderColor: '#334155',
                borderWidth: 1,
                padding: 12,
                displayColors: true,
                callbacks: {
                    label: function(context) {
                        let label = context.dataset.label || '';
                        if (label) {
                            label += ': ';
                        }
                        label += 'R$ ' + context.parsed.y.toLocaleString('pt-BR');
                        return label;
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: '#334155',
                    drawBorder: false
                },
                ticks: {
                    callback: function(value) {
                        return 'R$ ' + (value / 1000) + 'k';
                    },
                    padding: 10
                }
            },
            x: {
                grid: {
                    display: false,
                    drawBorder: false
                },
                ticks: {
                    padding: 10
                }
            }
        },
        interaction: {
            intersect: false,
            mode: 'index'
        }
    }
});

// ========================================
// GRÁFICO DE DISTRIBUIÇÃO POR CATEGORIA (Doughnut)
// ========================================
const categoryChartCtx = document.getElementById('categoryChart').getContext('2d');
const categoryChart = new Chart(categoryChartCtx, {
    type: 'doughnut',
    data: {
        labels: ['Eletrônicos', 'Roupas', 'Alimentos', 'Livros', 'Outros'],
        datasets: [{
            label: 'Vendas por Categoria',
            data: [35, 25, 20, 12, 8],
            backgroundColor: [
                chartColors.primary,
                chartColors.success,
                chartColors.warning,
                chartColors.info,
                chartColors.purple
            ],
            borderColor: '#1e293b',
            borderWidth: 3,
            hoverOffset: 15,
            hoverBorderColor: '#fff',
            hoverBorderWidth: 2
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                display: true,
                position: 'bottom',
                labels: {
                    padding: 20,
                    usePointStyle: true,
                    pointStyle: 'circle',
                    font: {
                        size: 13,
                        weight: '600'
                    }
                }
            },
            tooltip: {
                backgroundColor: '#1e293b',
                titleColor: '#f1f5f9',
                bodyColor: '#94a3b8',
                borderColor: '#334155',
                borderWidth: 1,
                padding: 12,
                callbacks: {
                    label: function(context) {
                        let label = context.label || '';
                        let value = context.parsed || 0;
                        let total = context.dataset.data.reduce((a, b) => a + b, 0);
                        let percentage = ((value / total) * 100).toFixed(1);
                        return label + ': ' + percentage + '%';
                    }
                }
            }
        },
        cutout: '65%'
    }
});

// ========================================
// ANIMAÇÕES E INTERATIVIDADE
// ========================================

// Animar cards ao carregar
document.addEventListener('DOMContentLoaded', function() {
    // Adicionar animação suave aos cards de estatísticas
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // Animação para os itens do menu
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            const page = this.getAttribute('data-page');
            
            // Se for dashboard, apenas ativa o menu
            if (page === 'dashboard') {
                navItems.forEach(nav => nav.classList.remove('active'));
                this.classList.add('active');
                return;
            }
            
            // Para outros menus, mostra o SweetAlert
            showDemoAlert(page);
            
            // Ativa o menu clicado
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            // Fecha o menu mobile se estiver aberto
            const sidebar = document.querySelector('.sidebar');
            if (window.innerWidth <= 768 && sidebar.classList.contains('active')) {
                sidebar.classList.remove('active');
            }
        });
    });

    // Funcionalidade da barra de pesquisa
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('focus', function() {
            this.parentElement.style.borderColor = chartColors.primary;
            this.parentElement.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.1)';
        });

        searchInput.addEventListener('blur', function() {
            this.parentElement.style.borderColor = '#334155';
            this.parentElement.style.boxShadow = 'none';
        });
    }

    // Animação de hover nos botões de ação da tabela
    const actionButtons = document.querySelectorAll('.action-btn');
    actionButtons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
        });

        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Funcionalidade do botão de notificações
    const notificationBtn = document.querySelector('.notification-btn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', function() {
            alert('Você tem 3 novas notificações!');
            // Aqui você pode adicionar um dropdown de notificações
        });
    }
});

// ========================================
// ATUALIZAÇÃO DINÂMICA DOS DADOS
// ========================================

// Função para atualizar os gráficos com novos dados
function updateCharts() {
    // Simular novos dados
    const newSalesData = salesChart.data.datasets[0].data.map(
        value => value + Math.floor(Math.random() * 5000) - 2500
    );

    salesChart.data.datasets[0].data = newSalesData;
    salesChart.update('active');
}

// Função para atualizar os valores dos cards
function updateStatCards() {
    const statValues = document.querySelectorAll('.stat-value');
    statValues.forEach(value => {
        const currentValue = parseInt(value.textContent.replace(/[^\d]/g, ''));
        const change = Math.floor(Math.random() * 1000) - 500;
        const newValue = currentValue + change;
        
        // Animar a mudança
        value.style.transition = 'transform 0.3s ease';
        value.style.transform = 'scale(1.1)';
        
        setTimeout(() => {
            if (value.textContent.includes('R$')) {
                value.textContent = 'R$ ' + newValue.toLocaleString('pt-BR');
            } else {
                value.textContent = newValue.toLocaleString('pt-BR');
            }
            value.style.transform = 'scale(1)';
        }, 150);
    });
}

// Atualizar dados a cada 30 segundos (opcional - comentado para não sobrecarregar)
// setInterval(updateCharts, 30000);
// setInterval(updateStatCards, 30000);

// ========================================
// FILTROS DOS GRÁFICOS
// ========================================

// Adicionar funcionalidade aos selects de filtro
const chartFilters = document.querySelectorAll('.chart-filter');
chartFilters.forEach(filter => {
    filter.addEventListener('change', function() {
        console.log('Filtro alterado:', this.value);
        // Aqui você pode adicionar lógica para filtrar os dados dos gráficos
        this.style.borderColor = chartColors.primary;
        
        setTimeout(() => {
            this.style.borderColor = '#334155';
        }, 300);
    });
});

// ========================================
// RESPONSIVIDADE - Menu Mobile
// ========================================

function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('active');
    
    // Fechar sidebar ao clicar fora (apenas em mobile)
    if (sidebar.classList.contains('active')) {
        document.addEventListener('click', closeSidebarOnClickOutside);
    } else {
        document.removeEventListener('click', closeSidebarOnClickOutside);
    }
}

function closeSidebarOnClickOutside(e) {
    const sidebar = document.querySelector('.sidebar');
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    
    if (!sidebar.contains(e.target) && !mobileBtn.contains(e.target)) {
        sidebar.classList.remove('active');
        document.removeEventListener('click', closeSidebarOnClickOutside);
    }
}

// ========================================
// ALERTA DE DEMONSTRAÇÃO PARA MENUS
// ========================================

function showDemoAlert(page) {
    const pageNames = {
        'relatorios': {
            title: 'Relatórios',
            icon: 'chart-bar',
            description: 'Visualize relatórios detalhados de vendas, performance e análises.'
        },
        'usuarios': {
            title: 'Usuários',
            icon: 'users',
            description: 'Gerencie usuários, permissões e acessos ao sistema.'
        },
        'financas': {
            title: 'Finanças',
            icon: 'wallet',
            description: 'Controle financeiro completo: receitas, despesas e fluxo de caixa.'
        },
        'produtos': {
            title: 'Produtos',
            icon: 'box',
            description: 'Cadastro e gerenciamento do catálogo de produtos.'
        },
        'configuracoes': {
            title: 'Configurações',
            icon: 'cog',
            description: 'Personalize o sistema de acordo com suas necessidades.'
        }
    };
    
    const pageInfo = pageNames[page] || { title: 'Página', icon: 'info-circle', description: 'Conteúdo em desenvolvimento.' };
    
    Swal.fire({
        title: `<i class="fas fa-${pageInfo.icon}" style="color: #6366f1; margin-right: 10px;"></i>${pageInfo.title}`,
        html: `
            <div style="text-align: center; padding: 20px;">
                <p style="font-size: 16px; color: #64748b; margin-bottom: 20px;">
                    ${pageInfo.description}
                </p>
                <div style="background: linear-gradient(135deg, #6366f1, #8b5cf6); 
                            padding: 15px; 
                            border-radius: 10px; 
                            color: white;
                            font-weight: 600;">
                    🎯 Esta é uma versão de demonstração
                </div>
                <p style="font-size: 14px; color: #94a3b8; margin-top: 15px;">
                    Em um sistema real, esta página estaria totalmente funcional com todas as features implementadas.
                </p>
            </div>
        `,
        showConfirmButton: true,
        confirmButtonText: '<i class="fas fa-arrow-left"></i> Voltar ao Dashboard',
        confirmButtonColor: '#6366f1',
        background: '#1e293b',
        color: '#f1f5f9',
        showClass: {
            popup: 'animate__animated animate__fadeInDown'
        },
        hideClass: {
            popup: 'animate__animated animate__fadeOutUp'
        },
        customClass: {
            popup: 'swal-dark-theme',
            confirmButton: 'swal-confirm-btn'
        }
    });
}

// ========================================

function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('active');
    
    // Fechar sidebar ao clicar fora (apenas em mobile)
    if (sidebar.classList.contains('active')) {
        document.addEventListener('click', closeSidebarOnClickOutside);
    } else {
        document.removeEventListener('click', closeSidebarOnClickOutside);
    }
}

function closeSidebarOnClickOutside(e) {
    const sidebar = document.querySelector('.sidebar');
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    
    if (!sidebar.contains(e.target) && !mobileBtn.contains(e.target)) {
        sidebar.classList.remove('active');
        document.removeEventListener('click', closeSidebarOnClickOutside);
    }
}

// ========================================
// FUNÇÃO DE ATUALIZAR DASHBOARD
// ========================================

function refreshDashboard() {
    const refreshBtn = document.querySelector('.refresh-btn');
    const refreshIcon = refreshBtn.querySelector('i');
    
    // Animar o botão
    refreshIcon.style.transform = 'rotate(360deg)';
    refreshBtn.style.pointerEvents = 'none';
    
    // Mostrar feedback visual
    showNotification('Atualizando dados...', 'info');
    
    setTimeout(() => {
        // Atualizar gráficos
        updateCharts();
        
        // Atualizar cards
        updateStatCards();
        
        // Reset do botão
        refreshIcon.style.transform = 'rotate(0deg)';
        refreshBtn.style.pointerEvents = 'auto';
        
        // Mostrar mensagem de sucesso
        showNotification('✅ Dados atualizados com sucesso!', 'success');
        
    }, 1000);
}

// Função para mostrar notificações
function showNotification(message, type = 'info') {
    // Remover notificação anterior se existir
    const existingNotification = document.querySelector('.dashboard-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Criar notificação
    const notification = document.createElement('div');
    notification.className = `dashboard-notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Adicionar estilos inline
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: type === 'success' ? '#10b981' : '#3b82f6',
        color: 'white',
        padding: '16px 24px',
        borderRadius: '8px',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        fontSize: '14px',
        fontWeight: '600',
        zIndex: '9999',
        animation: 'slideInRight 0.4s ease',
        transition: 'all 0.3s ease'
    });
    
    // Adicionar ao body
    document.body.appendChild(notification);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Adicionar animação CSS para notificação
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Log de inicialização
console.log('✅ Dashboard iniciado com sucesso!');
console.log('📊 Gráficos Chart.js carregados');
console.log('🎨 Tema: Dark Mode Profissional');
console.log('📱 Menu mobile configurado');
console.log('🔄 Botão de atualização ativo');
