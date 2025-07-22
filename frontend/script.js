// Configuração da API
const API_BASE_URL = 'backend/api.php';

// Estado da aplicação
let tasks = [];
let categories = [];
let users = [];
let currentEditingTask = null;

// Elementos DOM
const elements = {
    taskList: document.getElementById('task-list'),
    taskModal: document.getElementById('task-modal'),
    taskForm: document.getElementById('task-form'),
    addTaskBtn: document.getElementById('add-task-btn'),
    modalClose: document.getElementById('modal-close'),
    cancelBtn: document.getElementById('cancel-btn'),
    refreshBtn: document.getElementById('refresh-btn'),
    clearFiltersBtn: document.getElementById('clear-filters'),
    loadingOverlay: document.getElementById('loading-overlay'),
    toastContainer: document.getElementById('toast-container'),
    
    // Filtros
    filterCategory: document.getElementById('filter-category'),
    filterStatus: document.getElementById('filter-status'),
    filterPriority: document.getElementById('filter-priority'),
    
    // Contadores
    pendingCount: document.getElementById('pending-count'),
    progressCount: document.getElementById('progress-count'),
    completedCount: document.getElementById('completed-count'),
    urgentCount: document.getElementById('urgent-count'),
    
    // Formulário
    taskTitle: document.getElementById('task-title'),
    taskDescription: document.getElementById('task-description'),
    taskCategory: document.getElementById('task-category'),
    taskPriority: document.getElementById('task-priority'),
    taskDueDate: document.getElementById('task-due-date'),
    taskStatus: document.getElementById('task-status'),
    modalTitle: document.getElementById('modal-title'),
    saveBtn: document.getElementById('save-btn')
};

// Inicialização da aplicação
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
});

// Inicializar aplicação
async function initializeApp() {
    showLoading(true);
    try {
        await Promise.all([
            loadCategories(),
            loadUsers(),
            loadTasks()
        ]);
        updateStats();
    } catch (error) {
        showToast('Erro ao carregar dados da aplicação', 'error');
        console.error('Erro na inicialização:', error);
    } finally {
        showLoading(false);
    }
}

// Configurar event listeners
function setupEventListeners() {
    // Botões principais
    elements.addTaskBtn.addEventListener('click', openAddTaskModal);
    elements.refreshBtn.addEventListener('click', refreshData);
    elements.clearFiltersBtn.addEventListener('click', clearFilters);
    
    // Modal
    elements.modalClose.addEventListener('click', closeModal);
    elements.cancelBtn.addEventListener('click', closeModal);
    elements.taskForm.addEventListener('submit', handleFormSubmit);
    
    // Filtros
    elements.filterCategory.addEventListener('change', applyFilters);
    elements.filterStatus.addEventListener('change', applyFilters);
    elements.filterPriority.addEventListener('change', applyFilters);
    
    // Fechar modal ao clicar fora
    elements.taskModal.addEventListener('click', function(e) {
        if (e.target === elements.taskModal) {
            closeModal();
        }
    });
    
    // Tecla ESC para fechar modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && elements.taskModal.classList.contains('active')) {
            closeModal();
        }
    });
}

// Funções de API
async function apiRequest(endpoint, options = {}) {
    const url = `${API_BASE_URL}/${endpoint}`;
    const config = {
        headers: {
            'Content-Type': 'application/json',
        },
        ...options
    };
    
    try {
        const response = await fetch(url, config);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || 'Erro na requisição');
        }
        
        return data;
    } catch (error) {
        console.error('Erro na API:', error);
        throw error;
    }
}

// Carregar dados
async function loadTasks() {
    try {
        const data = await apiRequest('tasks');
        tasks = data.tasks || [];
        renderTasks();
        updateStats();
    } catch (error) {
        showToast('Erro ao carregar tarefas', 'error');
        throw error;
    }
}

async function loadCategories() {
    try {
        const data = await apiRequest('categories');
        categories = data.categories || [];
        populateCategorySelects();
    } catch (error) {
        showToast('Erro ao carregar categorias', 'error');
        throw error;
    }
}

async function loadUsers() {
    try {
        const data = await apiRequest('users');
        users = data.users || [];
    } catch (error) {
        showToast('Erro ao carregar usuários', 'error');
        throw error;
    }
}

// Renderizar tarefas
function renderTasks(filteredTasks = null) {
    const tasksToRender = filteredTasks || tasks;
    
    if (tasksToRender.length === 0) {
        elements.taskList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-tasks"></i>
                <h3>Nenhuma tarefa encontrada</h3>
                <p>Comece criando uma nova tarefa para organizar seu trabalho de vendas.</p>
            </div>
        `;
        return;
    }
    
    elements.taskList.innerHTML = tasksToRender.map(task => createTaskHTML(task)).join('');
    
    // Adicionar event listeners para os botões de ação
    document.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const taskId = parseInt(e.target.closest('.task-item').dataset.taskId);
            editTask(taskId);
        });
    });
    
    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const taskId = parseInt(e.target.closest('.task-item').dataset.taskId);
            deleteTask(taskId);
        });
    });
}

// Criar HTML da tarefa
function createTaskHTML(task) {
    const dueDate = task.due_date ? new Date(task.due_date) : null;
    const isOverdue = dueDate && dueDate < new Date() && task.status !== 'Concluída';
    
    return `
        <div class="task-item" data-task-id="${task.id}">
            <div class="task-header">
                <h3 class="task-title">${escapeHtml(task.title)}</h3>
                <div class="task-actions">
                    <button class="btn-edit" title="Editar">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-delete" title="Excluir">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            
            <div class="task-meta">
                <span class="task-badge badge-status ${getStatusClass(task.status)}">
                    <i class="fas ${getStatusIcon(task.status)}"></i>
                    ${task.status}
                </span>
                <span class="task-badge badge-priority ${getPriorityClass(task.priority)}">
                    <i class="fas fa-flag"></i>
                    ${task.priority}
                </span>
                ${task.category_name ? `
                    <span class="task-badge badge-category">
                        <i class="fas fa-tag"></i>
                        ${task.category_name}
                    </span>
                ` : ''}
                ${task.username ? `
                    <span class="task-badge badge-user">
                        <i class="fas fa-user"></i>
                        ${task.username}
                    </span>
                ` : ''}
            </div>
            
            ${task.description ? `
                <div class="task-description">${escapeHtml(task.description)}</div>
            ` : ''}
            
            ${dueDate ? `
                <div class="task-due-date ${isOverdue ? 'overdue' : ''}">
                    <i class="fas fa-calendar-alt"></i>
                    Vencimento: ${formatDate(dueDate)}
                    ${isOverdue ? ' (Atrasada)' : ''}
                </div>
            ` : ''}
        </div>
    `;
}

// Funções auxiliares para renderização
function getStatusClass(status) {
    const statusMap = {
        'Pendente': 'pendente',
        'Em Andamento': 'andamento',
        'Concluída': 'concluida',
        'Cancelada': 'cancelada'
    };
    return statusMap[status] || '';
}

function getStatusIcon(status) {
    const iconMap = {
        'Pendente': 'fa-clock',
        'Em Andamento': 'fa-spinner',
        'Concluída': 'fa-check-circle',
        'Cancelada': 'fa-times-circle'
    };
    return iconMap[status] || 'fa-circle';
}

function getPriorityClass(priority) {
    const priorityMap = {
        'Baixa': 'baixa',
        'Média': 'media',
        'Alta': 'alta',
        'Urgente': 'urgente'
    };
    return priorityMap[priority] || '';
}

// Atualizar estatísticas
function updateStats() {
    const stats = {
        pending: tasks.filter(t => t.status === 'Pendente').length,
        progress: tasks.filter(t => t.status === 'Em Andamento').length,
        completed: tasks.filter(t => t.status === 'Concluída').length,
        urgent: tasks.filter(t => t.priority === 'Urgente' && t.status !== 'Concluída').length
    };
    
    elements.pendingCount.textContent = stats.pending;
    elements.progressCount.textContent = stats.progress;
    elements.completedCount.textContent = stats.completed;
    elements.urgentCount.textContent = stats.urgent;
}

// Populizar selects de categoria
function populateCategorySelects() {
    const categoryOptions = categories.map(cat => 
        `<option value="${cat.id}">${escapeHtml(cat.name)}</option>`
    ).join('');
    
    elements.taskCategory.innerHTML = '<option value="">Selecione...</option>' + categoryOptions;
    elements.filterCategory.innerHTML = '<option value="">Todas</option>' + categoryOptions;
}

// Modal functions
function openAddTaskModal() {
    currentEditingTask = null;
    elements.modalTitle.textContent = 'Nova Tarefa';
    elements.saveBtn.textContent = 'Criar Tarefa';
    elements.taskForm.reset();
    elements.taskModal.classList.add('active');
    elements.taskTitle.focus();
}

function openEditTaskModal(task) {
    currentEditingTask = task;
    elements.modalTitle.textContent = 'Editar Tarefa';
    elements.saveBtn.textContent = 'Salvar Alterações';
    
    // Preencher formulário
    elements.taskTitle.value = task.title;
    elements.taskDescription.value = task.description || '';
    elements.taskCategory.value = task.category_id || '';
    elements.taskPriority.value = task.priority;
    elements.taskStatus.value = task.status;
    
    if (task.due_date) {
        const date = new Date(task.due_date);
        elements.taskDueDate.value = date.toISOString().slice(0, 16);
    }
    
    elements.taskModal.classList.add('active');
    elements.taskTitle.focus();
}

function closeModal() {
    elements.taskModal.classList.remove('active');
    elements.taskForm.reset();
    currentEditingTask = null;
}

// Manipulação de formulário
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(elements.taskForm);
    const taskData = {
        title: formData.get('title').trim(),
        description: formData.get('description').trim(),
        category_id: formData.get('category_id') || null,
        priority: formData.get('priority'),
        status: formData.get('status'),
        due_date: formData.get('due_date') || null,
        user_id: 1 // Usuário padrão por enquanto
    };
    
    // Validação
    if (!taskData.title) {
        showToast('Título é obrigatório', 'error');
        return;
    }
    
    showLoading(true);
    
    try {
        if (currentEditingTask) {
            taskData.id = currentEditingTask.id;
            await apiRequest('tasks', {
                method: 'PUT',
                body: JSON.stringify(taskData)
            });
            showToast('Tarefa atualizada com sucesso', 'success');
        } else {
            await apiRequest('tasks', {
                method: 'POST',
                body: JSON.stringify(taskData)
            });
            showToast('Tarefa criada com sucesso', 'success');
        }
        
        closeModal();
        await loadTasks();
    } catch (error) {
        showToast('Erro ao salvar tarefa: ' + error.message, 'error');
    } finally {
        showLoading(false);
    }
}

// Editar tarefa
function editTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        openEditTaskModal(task);
    }
}

// Deletar tarefa
async function deleteTask(taskId) {
    if (!confirm('Tem certeza que deseja excluir esta tarefa?')) {
        return;
    }
    
    showLoading(true);
    
    try {
        await apiRequest('tasks', {
            method: 'DELETE',
            body: JSON.stringify({ id: taskId })
        });
        
        showToast('Tarefa excluída com sucesso', 'success');
        await loadTasks();
    } catch (error) {
        showToast('Erro ao excluir tarefa: ' + error.message, 'error');
    } finally {
        showLoading(false);
    }
}

// Filtros
function applyFilters() {
    const categoryFilter = elements.filterCategory.value;
    const statusFilter = elements.filterStatus.value;
    const priorityFilter = elements.filterPriority.value;
    
    let filteredTasks = tasks;
    
    if (categoryFilter) {
        filteredTasks = filteredTasks.filter(task => 
            task.category_id == categoryFilter
        );
    }
    
    if (statusFilter) {
        filteredTasks = filteredTasks.filter(task => 
            task.status === statusFilter
        );
    }
    
    if (priorityFilter) {
        filteredTasks = filteredTasks.filter(task => 
            task.priority === priorityFilter
        );
    }
    
    renderTasks(filteredTasks);
}

function clearFilters() {
    elements.filterCategory.value = '';
    elements.filterStatus.value = '';
    elements.filterPriority.value = '';
    renderTasks();
}

// Atualizar dados
async function refreshData() {
    showLoading(true);
    try {
        await loadTasks();
        showToast('Dados atualizados', 'success');
    } catch (error) {
        showToast('Erro ao atualizar dados', 'error');
    } finally {
        showLoading(false);
    }
}

// Utilitários
function showLoading(show) {
    if (show) {
        elements.loadingOverlay.classList.add('active');
    } else {
        elements.loadingOverlay.classList.remove('active');
    }
}

function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <div style="display: flex; align-items: center; gap: 8px;">
            <i class="fas ${getToastIcon(type)}"></i>
            <span>${escapeHtml(message)}</span>
        </div>
    `;
    
    elements.toastContainer.appendChild(toast);
    
    // Remover toast após 5 segundos
    setTimeout(() => {
        if (toast.parentNode) {
            toast.parentNode.removeChild(toast);
        }
    }, 5000);
}

function getToastIcon(type) {
    const iconMap = {
        'success': 'fa-check-circle',
        'error': 'fa-exclamation-circle',
        'warning': 'fa-exclamation-triangle',
        'info': 'fa-info-circle'
    };
    return iconMap[type] || 'fa-info-circle';
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatDate(date) {
    return date.toLocaleString('pt-BR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Exportar funções para uso global se necessário
window.TodoApp = {
    refreshData,
    showToast,
    loadTasks
};

