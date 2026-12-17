
"use strict";

// Настройка документа
document.documentElement.lang = "ru";
document.title = "MyTasks — список задач";

// Настройка адаптивности
const viewport = document.createElement("meta");
viewport.name = "viewport";
viewport.content = "width=device-width, initial-scale=1";
document.head.append(viewport);

// Подключение таблицы стилей
const stylesheet = document.createElement("link");
stylesheet.rel = "stylesheet";
stylesheet.href = "style.css";
document.head.append(stylesheet);

// Вспомогательная функция создания DOM-элементов
function createElement(tag, className = "", text = "") {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text) {
        element.textContent = text;
    }

    return element;
}

// Основной контейнер приложения
const app = createElement("main", "app");

// Шапка приложения
const header = createElement("header", "header");

const logo = createElement("div", "logo", "✓");
const headerText = createElement("div", "header-text");

const title = createElement("h1", "title", "MyTasks");
const subtitle = createElement(
    "p",
    "subtitle",
    "Твой день под контролем"
);

headerText.append(title, subtitle);
header.append(logo, headerText);

// Блок статистики
const stats = createElement("section", "stats");
stats.setAttribute("aria-label", "Статистика задач");

function createStat(label, className) {
    const card = createElement("article", "stat-card");
    const number = createElement("span", className, "0");
    const description = createElement("p", "stat-label", label);

    card.append(number, description);

    return { card, number };
}

const totalStat = createStat("Всего задач", "stat-number");
const activeStat = createStat("В процессе", "stat-number");
const completedStat = createStat("Выполнено", "stat-number");

stats.append(
    totalStat.card,
    activeStat.card,
    completedStat.card
);

// Секция добавления задачи
const formSection = createElement("section", "form-section");

const formTitle = createElement(
    "h2",
    "section-title",
    "Новая задача"
);

const taskForm = createElement("form", "task-form");

// Поле названия задачи
const titleLabel = createElement(
    "label",
    "field-label",
    "Название задачи"
);

titleLabel.htmlFor = "task-title";

const taskInput = createElement("input", "task-input");

taskInput.type = "text";
taskInput.id = "task-title";
taskInput.name = "title";
taskInput.placeholder = "Что нужно сделать?";
taskInput.required = true;
taskInput.maxLength = 200;
taskInput.autocomplete = "off";

// Поле даты
const dateLabel = createElement(
    "label",
    "field-label",
    "Дата выполнения"
);

dateLabel.htmlFor = "task-date";

const dateInput = createElement("input", "date-input");

dateInput.type = "date";
dateInput.id = "task-date";
dateInput.name = "date";
dateInput.required = true;

// Кнопка добавления
const addButton = createElement(
    "button",
    "primary-button",
    "+ Добавить задачу"
);

addButton.type = "submit";

// Нижняя часть формы
const formBottom = createElement("div", "form-bottom");
const dateField = createElement("div", "date-field");

dateField.append(dateLabel, dateInput);
formBottom.append(dateField, addButton);

taskForm.append(titleLabel, taskInput, formBottom);
formSection.append(formTitle, taskForm);

// Секция списка задач
const tasksSection = createElement("section", "tasks-section");

const tasksTitle = createElement(
    "h2",
    "section-title",
    "Мои задачи"
);

// Панель управления
const controls = createElement("div", "controls");

// Поиск задач
const searchInput = createElement("input", "search-input");

searchInput.type = "search";

searchInput.placeholder = "Поиск по названию или дате...";


searchInput.setAttribute(
    "aria-label",
    "Поиск по названию или дате"
);


// Контейнер фильтрации и сортировки
const controlsRow = createElement("div", "controls-row");

// Фильтрация по статусу
const filterGroup = createElement("div", "filter-group");

const filterOptions = [
    { value: "all", text: "Все задачи" },
    { value: "active", text: "Активные" },
    { value: "completed", text: "Выполненные" }
];

filterOptions.forEach((option) => {
    const button = createElement(
        "button",
        "filter-button",
        option.text
    );

    button.type = "button";
    button.dataset.filter = option.value;

    if (option.value === "all") {
        button.classList.add("active");
    }

    button.setAttribute(
        "aria-pressed",
        String(option.value === "all")
    );

    filterGroup.append(button);
});

// Сортировка задач
const sortSelect = createElement("select", "sort-select");

sortSelect.setAttribute("aria-label", "Сортировка задач");

const sortOptions = [
    { value: "manual", text: "Ручной порядок" },
    { value: "date-asc", text: "Сначала ближайшие" },
    { value: "date-desc", text: "Сначала дальние" }
];

sortOptions.forEach((item) => {
    const option = createElement("option", "", item.text);
    option.value = item.value;

    sortSelect.append(option);
});

controlsRow.append(filterGroup, sortSelect);
controls.append(searchInput, controlsRow);

// Список задач
const taskList = createElement("ul", "task-list");

taskList.setAttribute("aria-label", "Список задач");

// Сообщение для пустого списка
const emptyState = createElement("div", "empty-state");

const emptyIcon = createElement("span", "empty-icon", "✓");

const emptyTitle = createElement(
    "h3",
    "empty-title",
    "Пока нет задач"
);

const emptyText = createElement(
    "p",
    "empty-text",
    "Добавьте свою первую задачу, чтобы начать."
);

emptyState.append(emptyIcon, emptyTitle, emptyText);

// Подсказка о перетаскивании
const dragHint = createElement(
    "p",
    "drag-hint",
    "Перетаскивайте задачи, чтобы изменить их порядок"
);

tasksSection.append(
    tasksTitle,
    controls,
    taskList,
    emptyState,
    dragHint
);

// Подвал страницы
const footer = createElement(
    "footer",
    "footer",
    "MyTasks — персональный планировщик задач"
);

// Сборка приложения
app.append(
    header,
    stats,
    formSection,
    tasksSection,
    footer
);

document.body.append(app);


// Массив для хранения задач

// Массив для хранения задач

// Ключ для хранения задач в localStorage
const STORAGE_KEY = "mytasks_tasks";

// Загрузка сохраненных задач
let tasks = loadTasks();


// Текущий фильтр задач
let currentFilter = "all";

// Идентификатор перетаскиваемой задачи
let draggedTaskId = null;


// Форматирование даты
function formatDate(date) {
    const parts = date.split("-");
    return `${parts[2]}.${parts[1]}.${parts[0]}`;
}

// Обновление статистики
function updateStats() {
    const completedCount = tasks.filter(
        (task) => task.completed
    ).length;

    totalStat.number.textContent = tasks.length;

    activeStat.number.textContent =
        tasks.length - completedCount;

    completedStat.number.textContent =
        completedCount;
}

// Создание карточки задачи
function createTaskItem(task) {
    const item = createElement("li", "task-item");

    
item.dataset.id = task.id;

// Визуальное оформление выполненной задачи
if (task.completed) {
    item.classList.add("completed");
}


    // Основная информация о задаче
    const content = createElement(
        "div",
        "task-content"
    );

    const name = createElement(
        "h3",
        "task-name",
        task.title
    );

    const date = createElement(
        "time",
        "task-date",
        formatDate(task.date)
    );

    date.dateTime = task.date;

    content.append(name, date);

    // Контейнер кнопок
    const actions = createElement(
        "div",
        "task-actions"
    );

    // Кнопка удаления
    const deleteButton = createElement(
        "button",
        "icon-button delete-button",
        "Удалить"
    );

    deleteButton.type = "button";

    deleteButton.setAttribute(
        "aria-label",
        `Удалить задачу: ${task.title}`
    );

    deleteButton.addEventListener("click", () => {
        deleteTask(task.id);
    });

    
// Кнопка редактирования
const editButton = createElement(
    "button",
    "icon-button edit-button",
    "Редактировать"
);

editButton.type = "button";

editButton.setAttribute(
    "aria-label",
    `Редактировать задачу: ${task.title}`
);

editButton.addEventListener("click", () => {
    showEditForm(task, item);
});

actions.append(editButton, deleteButton);


    
// Галочка выполнения задачи
const checkbox = createElement(
    "input",
    "task-checkbox"
);

checkbox.type = "checkbox";
checkbox.checked = task.completed;

checkbox.setAttribute(
    "aria-label",
    `Отметить выполнение задачи: ${task.title}`
);

// Изменение статуса задачи
checkbox.addEventListener("change", () => {
    toggleTask(task.id);
});

// Сборка карточки задачи

// Значок перетаскивания задачи
const dragHandle = createElement(
    "span",
    "drag-handle",
    "⠿"
);

dragHandle.title = "Перетащить задачу";
dragHandle.setAttribute("aria-hidden", "true");

// Перетаскивание доступно в ручном порядке
const draggable = canDragTasks();

item.draggable = draggable;
dragHandle.hidden = !draggable;

if (draggable) {
    setupDragAndDrop(item, task);
}

// Сборка карточки задачи
item.append(
    dragHandle,
    checkbox,
    content,
    actions
);



    return item;
}

// Отображение списка задач

// Получение задач с учетом поиска,
// фильтрации и сортировки
function getVisibleTasks() {
    let result = [...tasks];

    // Фильтрация по статусу
    if (currentFilter === "active") {
        result = result.filter(
            (task) => !task.completed
        );
    }

    if (currentFilter === "completed") {
        result = result.filter(
            (task) => task.completed
        );
    }

    // Поиск по названию и дате
    const query = searchInput.value
        .trim()
        .toLowerCase();

    if (query) {
        result = result.filter((task) => {
            const title = task.title.toLowerCase();
            const formattedDate = formatDate(task.date);

            return title.includes(query) ||
                formattedDate.includes(query) ||
                task.date.includes(query);
        });
    }

    // Сортировка по дате
    if (sortSelect.value === "date-asc") {
        result.sort((a, b) => {
            return a.date.localeCompare(b.date);
        });
    }

    if (sortSelect.value === "date-desc") {
        result.sort((a, b) => {
            return b.date.localeCompare(a.date);
        });
    }

    return result;
}

// Отображение списка задач
function renderTasks() {
    taskList.replaceChildren();

    const visibleTasks = getVisibleTasks();

    visibleTasks.forEach((task) => {
        const item = createTaskItem(task);
        taskList.append(item);
    });

    // Отображение пустого состояния
    emptyState.hidden = visibleTasks.length > 0;

    if (tasks.length === 0) {
        emptyTitle.textContent = "Пока нет задач";

        emptyText.textContent =
            "Добавьте свою первую задачу, чтобы начать.";
    } else {
        emptyTitle.textContent = "Задачи не найдены";

        emptyText.textContent =
            "Попробуйте изменить поиск или фильтр.";
    }

    dragHint.hidden =
    !canDragTasks() || visibleTasks.length < 2;
    updateStats();
}


// Добавление новой задачи
function addTask(title, date) {
    const task = {
        id: Date.now().toString() +
            Math.random().toString(36).slice(2),
        title: title,
        date: date,
        completed: false
    };

    tasks.push(task);

saveTasks();

    renderTasks();
}



// Удаление задачи
function deleteTask(id) {
    tasks = tasks.filter(
        (task) => task.id !== id
    );

    saveTasks();

    renderTasks();
}


// Проверка названия при вводе
taskInput.addEventListener("input", () => {
    taskInput.setCustomValidity("");
});

// Обработка отправки формы
taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = taskInput.value.trim();
    const date = dateInput.value;

    if (!title) {
        taskInput.setCustomValidity(
            "Введите название задачи"
        );

        taskInput.reportValidity();
        return;
    }

    if (!date) {
        dateInput.reportValidity();
        return;
    }

    addTask(title, date);

    taskForm.reset();
    taskInput.focus();
});

// Первоначальное отображение приложения
renderTasks();


// Редактирование задачи
function showEditForm(task, item) {
    // Создание формы редактирования
    const editForm = createElement(
        "form",
        "edit-form"
    );

    const editTitle = createElement(
        "h3",
        "edit-title",
        "Редактирование задачи"
    );

    // Поле названия
    const nameLabel = createElement(
        "label",
        "field-label",
        "Название задачи"
    );

    const nameInput = createElement(
        "input",
        "task-input"
    );

    nameInput.type = "text";
    nameInput.id = `edit-name-${task.id}`;
    nameInput.value = task.title;
    nameInput.required = true;
    nameInput.maxLength = 200;

    nameLabel.htmlFor = nameInput.id;

    // Поле даты
    const editDateLabel = createElement(
        "label",
        "field-label",
        "Дата выполнения"
    );

    const editDateInput = createElement(
        "input",
        "date-input"
    );

    editDateInput.type = "date";
    editDateInput.id = `edit-date-${task.id}`;
    editDateInput.value = task.date;
    editDateInput.required = true;

    editDateLabel.htmlFor = editDateInput.id;

    // Контейнер кнопок
    const editActions = createElement(
        "div",
        "edit-actions"
    );

    const saveButton = createElement(
        "button",
        "primary-button",
        "Сохранить"
    );

    saveButton.type = "submit";

    const cancelButton = createElement(
        "button",
        "secondary-button",
        "Отмена"
    );

    cancelButton.type = "button";

    // Отмена редактирования
    cancelButton.addEventListener("click", () => {
        renderTasks();
    });

    // Сброс сообщения об ошибке
    nameInput.addEventListener("input", () => {
        nameInput.setCustomValidity("");
    });

    // Сохранение изменений
    editForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const newTitle = nameInput.value.trim();
        const newDate = editDateInput.value;

        if (!newTitle) {
            nameInput.setCustomValidity(
                "Введите название задачи"
            );

            nameInput.reportValidity();
            return;
        }

        if (!newDate) {
            editDateInput.reportValidity();
            return;
        }

        task.title = newTitle;
task.date = newDate;

saveTasks();

        renderTasks();
    });

    // Сборка формы
    editActions.append(saveButton, cancelButton);

    editForm.append(
        editTitle,
        nameLabel,
        nameInput,
        editDateLabel,
        editDateInput,
        editActions
    );

    // Замена содержимого карточки формой
   item.draggable = false;
item.replaceChildren(editForm);

    nameInput.focus();
}



// Изменение статуса выполнения задачи
function toggleTask(id) {
    const task = tasks.find(
        (task) => task.id === id
    );

    if (!task) {
        return;
    }

task.completed = !task.completed;

saveTasks();

    renderTasks();
}



// Поиск задач при вводе текста
searchInput.addEventListener("input", () => {
    renderTasks();
});

// Сортировка при изменении выбранного значения
sortSelect.addEventListener("change", () => {
    renderTasks();
});

// Фильтрация задач по статусу
const filterButtons = filterGroup.querySelectorAll(
    ".filter-button"
);

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;

        // Обновление активной кнопки
        filterButtons.forEach((filterButton) => {
            const isActive =
                filterButton === button;

            filterButton.classList.toggle(
                "active",
                isActive
            );

            filterButton.setAttribute(
                "aria-pressed",
                String(isActive)
            );
        });

        renderTasks();
    });
});



// Сохранение задач в localStorage
function saveTasks() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(tasks)
        );
    } catch (error) {
        console.error(
            "Ошибка сохранения задач:",
            error
        );
    }
}

// Загрузка задач из localStorage
function loadTasks() {
    try {
        const savedTasks = localStorage.getItem(
            STORAGE_KEY
        );

        if (!savedTasks) {
            return [];
        }

        const parsedTasks = JSON.parse(savedTasks);

        if (!Array.isArray(parsedTasks)) {
            return [];
        }

        // Проверка корректности сохраненных данных
        return parsedTasks.filter((task) => {
            return task !== null &&
                typeof task === "object" &&
                typeof task.id === "string" &&
                typeof task.title === "string" &&
                typeof task.date === "string" &&
                typeof task.completed === "boolean";
        });

    } catch (error) {
        console.error(
            "Ошибка загрузки задач:",
            error
        );

        return [];
    }
}



// Проверка доступности ручного перемещения
function canDragTasks() {
    return sortSelect.value === "manual" &&
        currentFilter === "all" &&
        searchInput.value.trim() === "";
}

// Очистка визуального состояния
function clearDragStyles() {
    const items = taskList.querySelectorAll(
        ".task-item"
    );

    items.forEach((item) => {
        item.classList.remove("dragging");
        item.classList.remove("drag-over");
        item.classList.remove("drag-before");
        item.classList.remove("drag-after");
    });
}

// Изменение порядка задач
function moveTask(sourceId, targetId, insertAfter) {
    if (sourceId === targetId) {
        return;
    }

    const sourceIndex = tasks.findIndex(
        (task) => task.id === sourceId
    );

    const targetIndex = tasks.findIndex(
        (task) => task.id === targetId
    );

    if (sourceIndex === -1 ||
        targetIndex === -1) {
        return;
    }

    // Удаление задачи со старой позиции
    const movedTask = tasks.splice(
        sourceIndex,
        1
    )[0];

    // Поиск новой позиции
    const newTargetIndex = tasks.findIndex(
        (task) => task.id === targetId
    );

    const insertIndex = insertAfter
        ? newTargetIndex + 1
        : newTargetIndex;

    // Вставка задачи на новую позицию
    tasks.splice(insertIndex, 0, movedTask);

    saveTasks();
    renderTasks();
}

// Подключение событий Drag-and-drop
function setupDragAndDrop(item, task) {

    // Начало перетаскивания
    item.addEventListener("dragstart", (event) => {
        if (!canDragTasks() || !item.draggable) {
            event.preventDefault();
            return;
        }

        draggedTaskId = task.id;

        event.dataTransfer.effectAllowed = "move";

        event.dataTransfer.setData(
            "text/plain",
            task.id
        );

        item.classList.add("dragging");
    });

    // Перемещение над другой задачей
    item.addEventListener("dragover", (event) => {
        if (!canDragTasks() ||
            !draggedTaskId ||
            draggedTaskId === task.id ||
            !item.draggable) {
            return;
        }

        event.preventDefault();

        event.dataTransfer.dropEffect = "move";

        const items = taskList.querySelectorAll(
            ".task-item"
        );

        items.forEach((element) => {
            element.classList.remove(
                "drag-over",
                "drag-before",
                "drag-after"
            );
        });

        const rect = item.getBoundingClientRect();

        const middle =
            rect.top + rect.height / 2;

        const insertAfter =
            event.clientY > middle;

        item.classList.add("drag-over");

        item.classList.add(
            insertAfter
                ? "drag-after"
                : "drag-before"
        );
    });

    // Уход курсора с карточки
    item.addEventListener("dragleave", (event) => {
        if (!item.contains(event.relatedTarget)) {
            item.classList.remove(
                "drag-over",
                "drag-before",
                "drag-after"
            );
        }
    });

    // Завершение перемещения
    item.addEventListener("drop", (event) => {
        event.preventDefault();

        if (!canDragTasks() ||
            !draggedTaskId ||
            draggedTaskId === task.id ||
            !item.draggable) {
            return;
        }

        const sourceId = draggedTaskId;

        const rect = item.getBoundingClientRect();

        const insertAfter =
            event.clientY >
            rect.top + rect.height / 2;

        draggedTaskId = null;

        clearDragStyles();

        moveTask(
            sourceId,
            task.id,
            insertAfter
        );
    });

    // Очистка после перетаскивания
    item.addEventListener("dragend", () => {
        draggedTaskId = null;
        clearDragStyles();
    });
}

