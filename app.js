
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
searchInput.placeholder = "Поиск задач...";
searchInput.setAttribute("aria-label", "Поиск по названию");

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

// Предотвращение перезагрузки страницы при отправке формы
taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
});
