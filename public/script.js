const API = '/api/tasks';

const form = document.getElementById('task-form');
const taskList = document.getElementById('task-list');
const message = document.getElementById('message');

function showMessage(text, error = false) {
    message.textContent = text;
    message.classList.toggle('error', error);
}

async function request(url, options) {
    const response = await fetch(url, options);

    if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
    }

    return response.json();
}

// Verificar estado del servidor
async function checkHealth() {
    const status = document.getElementById('server-status');

    try {
        const data = await request('/health');

        if (data.status !== 'OK') {
            throw new Error('Servidor no disponible');
        }

        status.textContent = 'Sistema operativo';
        status.className = 'status online';

    } catch {
        status.textContent = 'Sin conexión';
        status.className = 'status offline';
    }
}

// Actualizar indicadores
function updateStats(tasks) {
    const completed = tasks.filter(
        task => task.completed === 1
    ).length;

    document.getElementById('total').textContent =
        tasks.length;

    document.getElementById('completed').textContent =
        completed;

    document.getElementById('pending').textContent =
        tasks.length - completed;
}

// Obtener tareas
async function loadTasks() {
    try {
        const tasks = await request(API);

        updateStats(tasks);
        taskList.replaceChildren();

        if (tasks.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'empty';
            empty.textContent = 'No hay tareas registradas.';
            taskList.appendChild(empty);
            return;
        }

        tasks.forEach(task => {
            const card = document.createElement('div');

            card.className = task.completed
                ? 'task-card done'
                : 'task-card';

            const info = document.createElement('div');
            info.className = 'task-info';

            const title = document.createElement('h4');
            title.textContent = task.title;

            const description = document.createElement('p');
            description.textContent = task.description || '';

            info.append(title, description);

            const actions = document.createElement('div');
            actions.className = 'task-actions';

            const completeBtn = document.createElement('button');
            completeBtn.className = 'complete-btn';

            completeBtn.textContent = task.completed
                ? 'Reabrir'
                : 'Completar';

            completeBtn.addEventListener('click', () => {
                toggleTask(task.id, !task.completed);
            });

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.textContent = 'Eliminar';

            deleteBtn.addEventListener('click', () => {
                deleteTask(task.id);
            });

            actions.append(completeBtn, deleteBtn);
            card.append(info, actions);
            taskList.appendChild(card);
        });

    } catch {
        showMessage('No se pudieron cargar las tareas.', true);
    }
}

// Crear una tarea
form.addEventListener('submit', async event => {
    event.preventDefault();

    const title = document.getElementById('title').value.trim();
    const description = document.getElementById('description').value.trim();

    if (!title) {
        showMessage('El título es obligatorio.', true);
        return;
    }

    try {
        await request(API, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, description })
        });

        form.reset();
        showMessage('Tarea creada correctamente.');
        await loadTasks();

    } catch {
        showMessage('No se pudo crear la tarea.', true);
    }
});

// Completar o reabrir una tarea
async function toggleTask(id, completed) {
    try {
        await request(`${API}/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ completed })
        });

        showMessage('Tarea actualizada correctamente.');
        await loadTasks();

    } catch {
        showMessage('No se pudo actualizar la tarea.', true);
    }
}

// Eliminar una tarea
async function deleteTask(id) {
    if (!confirm('¿Deseas eliminar esta tarea?')) {
        return;
    }

    try {
        await request(`${API}/${id}`, {
            method: 'DELETE'
        });

        showMessage('Tarea eliminada correctamente.');
        await loadTasks();

    } catch {
        showMessage('No se pudo eliminar la tarea.', true);
    }
}

// Inicializar aplicación
checkHealth();
loadTasks();

setInterval(checkHealth, 30000);
