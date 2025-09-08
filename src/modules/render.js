import { projectsArray } from "./storage";

function renderProjectSelect(projectsArray) {
  const projectSelect = document.querySelector("#project-select");
  projectSelect.innerHTML = "";
  projectsArray.forEach((project) => {
    const option = document.createElement("option");

    option.setAttribute("value", "project-select");
    option.innerText = project.name;

    projectSelect.append(option);
  });
}

function renderProjects() {
  const projects = document.querySelector(".projects");
  projects.innerHTML = "";

  projectsArray.forEach((project) => {
    const projectItem = document.createElement("li");
    const projectBtn = document.createElement("button");

    projectItem.classList.add("project-item");
    projectBtn.classList.add("project-btn");

    projectBtn.innerText = project.name;
    projectItem.appendChild(projectBtn);
    projects.appendChild(projectItem);
  });
}

function renderTodos(project) {
  const todoList = document.querySelector(".todo-list");
  todoList.innerHTML = "";
  project.todos.forEach((todo) => {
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

    todoTitle.innerText = todo.title;
    todoDescription.innerText = todo.description;
    todoPriority.innerText = todo.priority;
    editBtn.innerText = "Edit";
    deleteBtn.innerHTML = "Delete";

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
