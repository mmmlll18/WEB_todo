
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
