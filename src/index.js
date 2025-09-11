import "./styles.css";
import { Todo } from "./modules/todo.js";
import { Project } from "./modules/project.js";
import { projectsArray } from "./modules/storage.js";
import { deletedTodosArray } from "./modules/storage.js";
import {
  renderProjects,
  renderTodos,
  renderProjectSelect,
} from "./modules/render.js";

const inbox = new Project("Inbox");
projectsArray.push(inbox);
renderProjectSelect(projectsArray);
renderProjects(projectsArray);

const title = document.querySelector("#title");
const description = document.querySelector("#description");
const projectName = document.querySelector("#project");
const selectedOption = document.querySelector("#project-select");
const priority = document.querySelector("#priority");
const addTodoBtn = document.querySelector(".add-todo-btn");
const addProjectBtn = document.querySelector(".add-project-btn");

addProjectBtn.addEventListener("click", () => {
  createProject(projectName.value);
  projectName.value = "";
});
addTodoBtn.addEventListener("click", () => {
  createTodo(
    selectedOption.value,
    title.value,
    description.value,
    priority.value
  );
  title.value = "";
  description.value = "";
});

function createTodo(projectName, title, description, priority) {
  const todo = new Todo(title, description, priority);
  const project = projectsArray.find((project) => project.name === projectName);
  if (project) {
    project.addTodo(todo);
    renderTodos(project);
  } else {
    console.log("No project found");
  }
}

function createProject(projectName) {
  let project = projectsArray.find((project) => project.name === projectName);
  if (!project) {
    project = new Project(projectName);
    projectsArray.push(project);
    renderProjects(projectsArray);
    renderProjectSelect(projectsArray);
  }
}

// Continue here
function deleteTodo(todosArray, id) {
  const toBeDeleted = todosArray.findIndex((deleted) => {
    return deleted.id === id;
  });

  deletedTodosArray.push(todosArray[toBeDeleted]);
  todosArray.splice(toBeDeleted, 1);

  console.log(deletedTodosArray);
  console.log(todosArray);
  console.log(toBeDeleted);
}

export { deleteTodo };
