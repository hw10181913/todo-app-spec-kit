/**
 * Skeuomorphic Todo List Application
 * 
 * A tactile, paper-like todo list with satisfying interactions.
 * All data persists in LocalStorage for offline use.
 */

(function() {
    'use strict';

    // ================================================
    // State Management
    // ================================================
    const STATE_KEY = 'skeuomorphic-todo-state';
    
    let state = {
        tasks: [],
        nextId: 1
    };

    // Load state from LocalStorage
    function loadState() {
        try {
            const saved = localStorage.getItem(STATE_KEY);
            if (saved) {
                state = JSON.parse(saved);
            }
        } catch (e) {
            console.warn('Could not load state from LocalStorage:', e);
        }
    }

    // Save state to LocalStorage
    function saveState() {
        try {
            localStorage.setItem(STATE_KEY, JSON.stringify(state));
        } catch (e) {
            console.warn('Could not save state to LocalStorage:', e);
        }
    }

    // ================================================
    // DOM Elements
    // ================================================
    const elements = {
        addTaskBtn: null,
        taskForm: null,
        taskTitle: null,
        taskDescription: null,
        taskDueDate: null,
        cancelBtn: null,
        taskList: null,
        emptyState: null,
        taskFormContainer: null
    };

    // Cache DOM elements
    function cacheElements() {
        elements.addTaskBtn = document.getElementById('addTaskBtn');
        elements.taskForm = document.getElementById('taskForm');
        elements.taskTitle = document.getElementById('taskTitle');
        elements.taskDescription = document.getElementById('taskDescription');
        elements.taskDueDate = document.getElementById('taskDueDate');
        elements.cancelBtn = document.getElementById('cancelBtn');
        elements.taskList = document.getElementById('taskList');
        elements.emptyState = document.getElementById('emptyState');
        elements.taskFormContainer = document.querySelector('.task-form-container');
    }

    // ================================================
    // Task CRUD Operations
    // ================================================
    function createTask(title, description, priority, dueDate) {
        const task = {
            id: state.nextId++,
            title: title.trim(),
            description: description.trim(),
            priority: priority || 'medium',
            dueDate: dueDate || null,
            completed: false,
            createdAt: Date.now(),
            order: state.tasks.length
        };
        
        state.tasks.unshift(task);
        saveState();
        return task;
    }

    function updateTask(id, updates) {
        const task = state.tasks.find(t => t.id === id);
        if (task) {
            Object.assign(task, updates, { updatedAt: Date.now() });
            saveState();
            return task;
        }
        return null;
    }

    function deleteTask(id) {
        const index = state.tasks.findIndex(t => t.id === id);
        if (index > -1) {
            const [deleted] = state.tasks.splice(index, 1);
            // Update order for remaining tasks
            state.tasks.forEach((task, i) => {
                task.order = i;
            });
            saveState();
            return deleted;
        }
        return null;
    }

    function toggleTaskComplete(id) {
        const task = state.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            task.completedAt = task.completed ? Date.now() : null;
            saveState();
            return task;
        }
        return null;
    }

    // ================================================
    // Render Functions
    // ================================================
    function formatDate(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString);
        const options = { month: 'short', day: 'numeric' };
        return date.toLocaleDateString('zh-CN', options);
    }

    function isOverdue(dateString) {
        if (!dateString) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return new Date(dateString) < today;
    }

    function renderEmptyState() {
        const show = state.tasks.length === 0;
        elements.emptyState.classList.toggle('active', show);
        elements.taskList.style.display = show ? 'none' : 'flex';
    }

    function createTaskCardElement(task) {
        const template = document.getElementById('taskCardTemplate');
        const clone = template.content.cloneNode(true);
        const card = clone.querySelector('.task-card');
        
        card.dataset.id = task.id;
        card.draggable = true;
        
        // Set content
        const title = card.querySelector('.task-title');
        title.textContent = task.title;
        
        const description = card.querySelector('.task-description');
        if (task.description) {
            description.textContent = task.description;
            description.style.display = 'block';
        } else {
            description.style.display = 'none';
        }
        
        // Due date
        const dueDate = card.querySelector('.due-date');
        if (task.dueDate) {
            dueDate.textContent = '📅 ' + formatDate(task.dueDate);
            dueDate.classList.toggle('overdue', isOverdue(task.dueDate) && !task.completed);
        } else {
            dueDate.style.display = 'none';
        }
        
        // Priority badge
        const priorityBadge = card.querySelector('.priority-badge');
        priorityBadge.classList.add(`priority-${task.priority}`);
        
        // Checkbox
        const checkbox = card.querySelector('.task-checkbox');
        checkbox.checked = task.completed;
        
        // Completed state
        if (task.completed) {
            card.classList.add('completed');
        }
        
        // Event listeners
        setupCardEventListeners(card, task);
        
        return card;
    }

    function renderTasks() {
        elements.taskList.innerHTML = '';
        
        // Sort by order
        const sortedTasks = [...state.tasks].sort((a, b) => a.order - b.order);
        
        sortedTasks.forEach(task => {
            const card = createTaskCardElement(task);
            elements.taskList.appendChild(card);
        });
        
        renderEmptyState();
    }

    // ================================================
    // Event Handlers
    // ================================================
    function setupCardEventListeners(card, task) {
        const checkbox = card.querySelector('.task-checkbox');
        const editBtn = card.querySelector('.edit-btn');
        const deleteBtn = card.querySelector('.delete-btn');
        
        // Checkbox toggle
        checkbox.addEventListener('change', () => {
            const updatedTask = toggleTaskComplete(card.dataset.id);
            if (updatedTask) {
                card.classList.toggle('completed', updatedTask.completed);
                
                if (updatedTask.completed) {
                    // Add writing animation to strikethrough
                    const title = card.querySelector('.task-title');
                    title.style.textDecoration = 'line-through';
                    title.style.opacity = '0.6';
                    
                    // Update overdue status
                    const dueDate = card.querySelector('.due-date');
                    if (dueDate) {
                        dueDate.classList.remove('overdue');
                    }
                } else {
                    const title = card.querySelector('.task-title');
                    title.style.textDecoration = 'none';
                    title.style.opacity = '1';
                }
                
                saveState();
            }
        });
        
        // Edit button
        editBtn.addEventListener('click', () => {
            enableEditMode(card, task);
        });
        
        // Delete button with crumple animation
        deleteBtn.addEventListener('click', () => {
           crumpleAndDelete(card, task.id);
        });
        
        // Drag events
        setupDragEvents(card);
    }

    function enableEditMode(card, task) {
        card.classList.add('editing');
        
        // Create edit form
        const editForm = document.createElement('div');
        editForm.className = 'edit-form';
        editForm.innerHTML = `
            <input type="text" class="edit-title-input" value="${escapeHtml(task.title)}" placeholder="任务标题...">
            <textarea class="edit-desc-input" placeholder="描述...">${escapeHtml(task.description)}</textarea>
            <div class="form-meta">
                <input type="date" class="edit-date-input" value="${task.dueDate || ''}">
            </div>
            <div class="edit-actions">
                <button class="save-btn">保存</button>
                <button class="discard-btn">取消</button>
            </div>
        `;
        
        card.appendChild(editForm);
        
        // Focus title input
        const titleInput = editForm.querySelector('.edit-title-input');
        titleInput.focus();
        titleInput.select();
        
        // Save button
        editForm.querySelector('.save-btn').addEventListener('click', () => {
            const newTitle = titleInput.value.trim();
            const newDesc = editForm.querySelector('.edit-desc-input').value.trim();
            const newDate = editForm.querySelector('.edit-date-input').value;
            
            if (newTitle) {
                updateTask(task.id, {
                    title: newTitle,
                    description: newDesc,
                    dueDate: newDate || null
                });
                
                card.remove();
                renderTasks();
            }
        });
        
        // Cancel button
        editForm.querySelector('.discard-btn').addEventListener('click', () => {
            card.classList.remove('editing');
            editForm.remove();
        });
        
        // Enter key to save
        titleInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                editForm.querySelector('.save-btn').click();
            }
        });
        
        // Escape to cancel
        document.addEventListener('keydown', function escHandler(e) {
            if (e.key === 'Escape' && card.classList.contains('editing')) {
                card.classList.remove('editing');
                editForm.remove();
                document.removeEventListener('keydown', escHandler);
            }
        });
    }

    function crumpleAndDelete(card, taskId) {
        // Add crumpling animation class
        card.classList.add('crumpling');
        
        // Play crumple sound (optional, silent for now)
        // playSound('crumple');
        
        // Remove after animation
        setTimeout(() => {
            deleteTask(taskId);
            card.remove();
            renderEmptyState();
        }, 500);
    }

    // ================================================
    // Drag and Drop
    // ================================================
    function setupDragEvents(card) {
        let isDragging = false;
        let dragOver = null;
        
        card.addEventListener('dragstart', (e) => {
            isDragging = true;
            card.classList.add('dragging');
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', card.dataset.id);
        });
        
        card.addEventListener('dragend', () => {
            isDragging = false;
            card.classList.remove('dragging');
            if (dragOver) {
                dragOver.classList.remove('drag-over');
                dragOver = null;
            }
        });
        
        card.addEventListener('dragover', (e) => {
            e.preventDefault();
            if (isDragging && dragOver !== card) {
                if (dragOver) {
                    dragOver.classList.remove('drag-over');
                }
                dragOver = card;
                card.classList.add('drag-over');
            }
        });
        
        card.addEventListener('dragleave', () => {
            if (dragOver === card) {
                card.classList.remove('drag-over');
                dragOver = null;
            }
        });
        
        card.addEventListener('drop', (e) => {
            e.preventDefault();
            if (dragOver) {
                dragOver.classList.remove('drag-over');
            }
            
            const draggedId = parseInt(e.dataTransfer.getData('text/plain'));
            const targetId = parseInt(card.dataset.id);
            
            if (draggedId !== targetId) {
                // Reorder tasks
                const draggedIndex = state.tasks.findIndex(t => t.id === draggedId);
                const targetIndex = state.tasks.findIndex(t => t.id === targetId);
                
                if (draggedIndex > -1 && targetIndex > -1) {
                    const [draggedTask] = state.tasks.splice(draggedIndex, 1);
                    state.tasks.splice(targetIndex, 0, draggedTask);
                    
                    // Update order values
                    state.tasks.forEach((task, i) => {
                        task.order = i;
                    });
                    
                    saveState();
                    renderTasks();
                }
            }
            
            dragOver = null;
        });
        
        // Touch support for mobile
        card.addEventListener('touchstart', handleTouchStart, { passive: true });
        card.addEventListener('touchmove', handleTouchMove, { passive: false });
        card.addEventListener('touchend', handleTouchEnd);
        
        let touchCard = null;
        let touchStartY = 0;
        let touchStartX = 0;
        let touchClone = null;
        
        function handleTouchStart(e) {
            const touch = e.touches[0];
            touchCard = card;
            touchStartY = touch.clientY;
            touchStartX = touch.clientX;
        }
        
        function handleTouchMove(e) {
            if (!touchCard) return;
            e.preventDefault();
            
            const touch = e.touches[0];
            const deltaY = touch.clientY - touchStartY;
            
            if (Math.abs(deltaY) > 10) {
                touchCard.classList.add('dragging');
                
                // Create clone if not exists
                if (!touchClone) {
                    touchClone = touchCard.cloneNode(true);
                    touchClone.style.position = 'fixed';
                    touchClone.style.pointerEvents = 'none';
                    touchClone.style.zIndex = '9999';
                    touchClone.style.opacity = '0.9';
                    document.body.appendChild(touchClone);
                }
                
                touchClone.style.left = (touch.clientX - touchCard.offsetWidth / 2) + 'px';
                touchClone.style.top = (touch.clientY - touchCard.offsetHeight / 2) + 'px';
                
                // Find element under touch
                const elementUnder = document.elementFromPoint(touch.clientX, touch.clientY);
                const targetCard = elementUnder?.closest('.task-card');
                
                if (targetCard && targetCard !== touchCard) {
                    targetCard.classList.add('drag-over');
                }
            }
        }
        
        function handleTouchEnd(e) {
            if (!touchCard || !touchClone) {
                touchCard = null;
                return;
            }
            
            const touch = e.changedTouches[0];
            const elementUnder = document.elementFromPoint(touch.clientX, touch.clientY);
            const targetCard = elementUnder?.closest('.task-card');
            
            if (targetCard && targetCard !== touchCard) {
                const draggedId = parseInt(touchCard.dataset.id);
                const targetId = parseInt(targetCard.dataset.id);
                
                const draggedIndex = state.tasks.findIndex(t => t.id === draggedId);
                const targetIndex = state.tasks.findIndex(t => t.id === targetId);
                
                if (draggedIndex > -1 && targetIndex > -1) {
                    const [draggedTask] = state.tasks.splice(draggedIndex, 1);
                    state.tasks.splice(targetIndex, 0, draggedTask);
                    
                    state.tasks.forEach((task, i) => {
                        task.order = i;
                    });
                    
                    saveState();
                    renderTasks();
                }
            }
            
            touchCard.classList.remove('dragging');
            document.querySelectorAll('.drag-over').forEach(el => {
                el.classList.remove('drag-over');
            });
            
            if (touchClone) {
                touchClone.remove();
                touchClone = null;
            }
            
            touchCard = null;
        }
    }

    // ================================================
    // Form Handling
    // ================================================
    function handleAddTaskClick() {
        elements.taskForm.classList.add('active');
        elements.addTaskBtn.style.display = 'none';
        elements.taskTitle.focus();
    }

    function handleCancelAdd() {
        elements.taskForm.classList.remove('active');
        elements.addTaskBtn.style.display = 'flex';
        resetForm();
    }

    function handleFormSubmit(e) {
        e.preventDefault();
        
        const title = elements.taskTitle.value.trim();
        if (!title) {
            elements.taskTitle.focus();
            return;
        }
        
        const description = elements.taskDescription.value.trim();
        const dueDate = elements.taskDueDate.value;
        const priority = document.querySelector('input[name="priority"]:checked').value;
        
        const newTask = createTask(title, description, priority, dueDate);
        
        // Render with animation
        const card = createTaskCardElement(newTask);
        card.classList.add('writing');
        elements.taskList.insertBefore(card, elements.taskList.firstChild);
        
        renderEmptyState();
        handleCancelAdd();
    }

    function resetForm() {
        elements.taskTitle.value = '';
        elements.taskDescription.value = '';
        elements.taskDueDate.value = '';
        document.getElementById('priorityMedium').checked = true;
    }

    // ================================================
    // Utility Functions
    // ================================================
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // ================================================
    // Initialization
    // ================================================
    function init() {
        cacheElements();
        loadState();
        renderTasks();
        
        // Event listeners
        elements.addTaskBtn.addEventListener('click', handleAddTaskClick);
        elements.cancelBtn.addEventListener('click', handleCancelAdd);
        elements.taskForm.addEventListener('submit', handleFormSubmit);
        
        // Close form on Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && elements.taskForm.classList.contains('active')) {
                handleCancelAdd();
            }
        });
        
        // Close form when clicking outside
        document.addEventListener('click', (e) => {
            if (elements.taskForm.classList.contains('active') &&
                !elements.taskForm.contains(e.target) &&
                !elements.addTaskBtn.contains(e.target)) {
                handleCancelAdd();
            }
        });
        
        // Set default date to today
        const today = new Date().toISOString().split('T')[0];
        elements.taskDueDate.setAttribute('min', today);
    }

    // Start the app when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
