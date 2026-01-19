/* =========================
   LOCAL STORAGE
========================= */

const getTasksFromLocalStorage = () => {
    const tasks = JSON.parse(localStorage.getItem('tasks'));
    return tasks ? tasks : [];
};

const setTasksInLocalStorage = (tasks) => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
};

/* =========================
   CONTADOR DE TAREFAS
========================= */

const renderTasksProgressData = (tasks) => {
    let progress = document.getElementById('tasks-progress');

    if (!progress) {
        progress = document.createElement('div');
        progress.id = 'tasks-progress';
        document.getElementById('todo-footer').appendChild(progress);
    }

    const done = tasks.filter(task => task.checked).length;
    const total = tasks.length;

    progress.textContent = `${done}/${total} concluídas`;
};

/* =========================
   CRIAÇÃO DE ELEMENTOS
========================= */

const createCheckIcon = () => {
    const icon = document.createElement('span');
    icon.className = 'check-icon';
    icon.textContent = '✔';
    return icon;
};

const getConcludeButton = (taskId) => {
    const button = document.createElement('button');
    button.className = 'conclude-btn';
    button.textContent = 'Concluir';
    button.onclick = () => concludeTask(taskId);
    return button;
};

/* =========================
   RENDERIZAÇÃO DA TAREFA
========================= */

const createTaskListItem = (task) => {
    const list = document.getElementById('todo-list');

    const li = document.createElement('li');
    li.id = task.id;
    li.className = 'task-item';

    const title = document.createElement('span');
    title.textContent = task.description;

    if (task.checked) {
        title.classList.add('completed-text');
        li.appendChild(title);
        li.appendChild(createCheckIcon());
    } else {
        li.appendChild(title);
        li.appendChild(getConcludeButton(task.id));
    }

    list.appendChild(li);
};

/* =========================
   AÇÕES
========================= */

const concludeTask = (taskId) => {
    const tasks = getTasksFromLocalStorage();

    const updatedTasks = tasks.map(task =>
        task.id === taskId
            ? { ...task, checked: true }
            : task
    );

    setTasksInLocalStorage(updatedTasks);
    renderTasksProgressData(updatedTasks);

    updateTaskUI(taskId);
};

const updateTaskUI = (taskId) => {
    const taskItem = document.getElementById(taskId);
    const title = taskItem.querySelector('span');
    const button = taskItem.querySelector('.conclude-btn');

    title.classList.add('completed-text');
    button.replaceWith(createCheckIcon());
};

/* =========================
   CRIAR NOVA TAREFA
========================= */

const getNewTaskId = () => {
    const tasks = getTasksFromLocalStorage();
    return tasks.length ? tasks[tasks.length - 1].id + 1 : 1;
};

const createTask = (event) => {
    event.preventDefault();

    const input = document.getElementById('description');
    const description = input.value.trim();

    if (!description) return;

    const newTask = {
        id: getNewTaskId(),
        description,
        checked: false
    };

    const tasks = getTasksFromLocalStorage();
    const updatedTasks = [...tasks, newTask];

    setTasksInLocalStorage(updatedTasks);
    createTaskListItem(newTask);
    renderTasksProgressData(updatedTasks);

    input.value = '';
};

/* =========================
   REMOVER CONCLUÍDAS
========================= */

const removeDoneTasks = () => {
    const tasks = getTasksFromLocalStorage();
    const activeTasks = tasks.filter(task => !task.checked);

    setTasksInLocalStorage(activeTasks);
    document.getElementById('todo-list').innerHTML = '';

    activeTasks.forEach(createTaskListItem);
    renderTasksProgressData(activeTasks);
};

/* =========================
   INIT
========================= */

window.onload = () => {
    const form = document.getElementById('create-todo-form');
    form.addEventListener('submit', createTask);

    const tasks = getTasksFromLocalStorage();
    tasks.forEach(createTaskListItem);

    renderTasksProgressData(tasks);
};
