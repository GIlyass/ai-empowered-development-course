import { VibeKanbanWebCompanion } from 'vibe-kanban-web-companion';
import { format, parseISO, isValid, isPast, isToday, isTomorrow } from 'date-fns';

// localStorage helper functions
function loadTodos() {
    try {
        const stored = localStorage.getItem('todos');
        return stored ? JSON.parse(stored) : [];
    } catch (e) {
        return [];
    }
}

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Todos array (Feature 1)
let todos = loadTodos();
let nextId = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1;

// Current filter (Feature 2)
let currentFilter = 'all';

// Sort mode for todos
let sortByDueDate = false;

document.addEventListener('DOMContentLoaded', () => {
    init();
    initVibeKanban();
});

function init() {
    // Wire up add button
    const addBtn = document.getElementById('addBtn');
    const todoInput = document.getElementById('todoInput');

    addBtn.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTodo();
    });

    // Wire up filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => setFilter(btn.dataset.filter));
    });

    // Wire up sort button
    const sortBtn = document.getElementById('sortByDateBtn');
    sortBtn.addEventListener('click', toggleSortByDate);

    renderTodos();
}

function initVibeKanban() {
    const companion = new VibeKanbanWebCompanion();
    companion.render(document.body);
}

// Feature 1: Add, toggle, delete todos
function addTodo() {
    const input = document.getElementById('todoInput');
    const dueDateInput = document.getElementById('dueDateInput');
    const text = input.value.trim();

    if (text === '') return;

    todos.push({
        id: nextId++,
        text: text,
        completed: false,
        dueDate: dueDateInput.value || null
    });

    input.value = '';
    dueDateInput.value = '';
    renderTodos();
    saveTodos();
}

function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        renderTodos();
        saveTodos();
    }
}

function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    renderTodos();
    saveTodos();
}

// Feature 1: Render todos
function renderTodos() {
    const todoList = document.getElementById('todoList');
    const filteredTodos = getFilteredTodos();

    todoList.innerHTML = '';

    filteredTodos.forEach(todo => {
        const li = document.createElement('li');
        li.className = 'todo-item';
        if (todo.completed) li.classList.add('completed');

        const dueDateDisplay = todo.dueDate ? formatDueDate(todo.dueDate) : '';
        const dueDateHtml = dueDateDisplay ? `<span class="due-date">${dueDateDisplay}</span>` : '';

        li.innerHTML = `
            <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''}>
            <span class="todo-text">${escapeHtml(todo.text)}</span>
            ${dueDateHtml}
            <button class="todo-delete">Delete</button>
        `;

        li.querySelector('.todo-checkbox').addEventListener('change', () => toggleTodo(todo.id));
        li.querySelector('.todo-delete').addEventListener('click', () => deleteTodo(todo.id));

        todoList.appendChild(li);
    });
}

// Feature 2: Filter todos based on current filter
function getFilteredTodos() {
    let filtered;
    if (currentFilter === 'active') {
        filtered = todos.filter(t => !t.completed);
    } else if (currentFilter === 'completed') {
        filtered = todos.filter(t => t.completed);
    } else {
        filtered = todos; // 'all'
    }

    if (sortByDueDate) {
        return sortTodosByDate(filtered);
    }
    return filtered;
}

// Sort todos by due date (upcoming first)
function sortTodosByDate(todosToSort) {
    return todosToSort.sort((a, b) => {
        // Todos without due dates go to the end
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;

        const dateA = parseISO(a.dueDate);
        const dateB = parseISO(b.dueDate);
        return dateA - dateB;
    });
}

// Format due date for display
function formatDueDate(dateString) {
    try {
        const date = parseISO(dateString);
        if (!isValid(date)) return '';

        if (isPast(date)) {
            return `Overdue: ${format(date, 'MMM d, yyyy')}`;
        } else if (isToday(date)) {
            return 'Due Today';
        } else if (isTomorrow(date)) {
            return 'Due Tomorrow';
        }
        return format(date, 'MMM d, yyyy');
    } catch (e) {
        return '';
    }
}

// Feature 2: Set filter and update UI
function setFilter(filter) {
    currentFilter = filter;

    // Update button styling
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === filter) {
            btn.classList.add('active');
        }
    });

    renderTodos();
}

// Toggle sort by due date
function toggleSortByDate() {
    sortByDueDate = !sortByDueDate;
    const sortBtn = document.getElementById('sortByDateBtn');
    sortBtn.classList.toggle('active', sortByDueDate);
    renderTodos();
}

// Utility function to escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
