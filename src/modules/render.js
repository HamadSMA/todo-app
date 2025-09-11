import { deletedTodosArray } from "./storage";
import { deleteTodo } from "./../index.js";
function renderProjectSelect(projectsArray) {
  const projectSelect = document.querySelector("#project-select");
  projectSelect.innerHTML = "";
  projectsArray.forEach((project) => {
    const option = document.createElement("option");
    option.setAttribute("value", project.name);
    option.innerText = project.name;

    projectSelect.append(option);
  });
}

function renderProjects(projectsArray) {
  const projects = document.querySelector(".projects");
  projects.innerHTML = "";

  projectsArray.forEach((project) => {
    const projectItem = document.createElement("li");
    const projectBtn = document.createElement("button");

    projectItem.classList.add("project-item");
    projectBtn.classList.add("project-btn");
    projectBtn.dataset.projectId = project.id;
    projectBtn.innerText = project.name;

    projectBtn.addEventListener("click", () => {
      renderTodos(project);
    });

    projectItem.appendChild(projectBtn);
    projects.appendChild(projectItem);
  });
}

function renderTodos(project) {
  const todoList = document.querySelector(".todo-list");
  todoList.innerHTML = "";
  const todosArray = project.todos;
  todosArray.forEach((todo) => {
    const todoItem = document.createElement("li");
    const todoTitle = document.createElement("h2");
    const todoDescription = document.createElement("p");
    const todoPriority = document.createElement("p");
    const editBtn = document.createElement("button");
    const deleteBtn = document.createElement("button");

    todoItem.classList.add("todo-item");
    todoTitle.classList.add("todo-title");
    todoDescription.classList.add("todo-description");
    todoPriority.classList.add("todo-priority");
    editBtn.classList.add("edit-btn");
    deleteBtn.classList.add("delete-btn");
    editBtn.dataset.todoId = todo.id;
    deleteBtn.dataset.todoId = todo.id;

    todoTitle.innerText = todo.title;
    todoDescription.innerText = todo.description;
    todoPriority.innerText = todo.priority;
    editBtn.innerText = "Edit";
    deleteBtn.innerHTML = "Delete";

    // editBtn.addEventListener("click", () => {});

    deleteBtn.addEventListener("click", () => {
      deleteTodo(todosArray, todo.id);
      renderTodos(project);
    });
    todoItem.append(
      todoTitle,
      todoDescription,
      todoPriority,
      editBtn,
      deleteBtn
    );
    todoList.appendChild(todoItem);
  });
}

export { renderProjects, renderTodos, renderProjectSelect };
