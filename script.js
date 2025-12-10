// Lista simple de tareas para demostrar MVC
let tasks = [];

// Función simple para agregar tareas
function addTask() {
    const input = document.getElementById('taskInput');
    const taskText = input.value.trim();
    
    if (taskText) {
        tasks.push({
            id: Date.now(),
            text: taskText
        });
        
        input.value = '';
        renderTasks();
    }
}

// Función para mostrar las tareas
function renderTasks() {
    const taskList = document.getElementById('taskList');
    
    if (tasks.length === 0) {
        taskList.innerHTML = '<p style="text-align: center; color: rgba(255,255,255,0.7); padding: 1rem;">No hay tareas aún</p>';
        return;
    }
    
    taskList.innerHTML = tasks.map(task => `
        <div style="background: rgba(255,255,255,0.2); padding: 0.8rem; margin: 0.5rem 0; border-radius: 5px;">
            ${task.text}
        </div>
    `).join('');
}

// Permitir agregar tareas con Enter
document.addEventListener('DOMContentLoaded', function() {
    const taskInput = document.getElementById('taskInput');
    if (taskInput) {
        taskInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addTask();
            }
        });
    }
    
    // Mostrar estado inicial
    renderTasks();
});