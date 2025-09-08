import "./styles.css";
import { Todo } from "./modules/todo.js";
import { Project } from "./modules/project.js";
import { projectsArray, allTodos } from "./modules/storage.js";
import {
  renderProjects,
  renderTodos,
  renderProjectSelect,
} from "./modules/render.js";

const title = document.querySelector("#title");
const description = document.querySelector("#description");
const projectName = document.querySelector("#project");
const priority = document.querySelector("#priority");
const addTodoBtn = document.querySelector(".add-todo-btn");
const addProjectBtn = document.querySelector(".add-project-btn");

const inbox = new Project("Inbox");
projectsArray.push(inbox);
console.log(projectsArray);
renderProjects();

addProjectBtn.addEventListener("click", () => createProject(projectName.value));

addTodoBtn.addEventListener("click", () =>
  createTodo(projectName.value, title.value, description.value, priority.value)
);

function createTodo(projectName, title, description, priority) {
  const todo = new Todo(title, description, priority);
  const project = projectsArray.find((project) => project.name === projectName);
  if (project) {
    project.addTodo(todo);
    renderTodos(project);
    // console.log(project.todos);
    // console.log(project);
  } else {
    console.log("No project found");
  }
  allTodos.push(todo);
  console.log(allTodos);
}

function createProject(projectName) {
  let project = projectsArray.find((project) => project.name === projectName);
  if (!project) {
    project = new Project(projectName);
    projectsArray.push(project);
    renderProjects();
    renderProjectSelect(projectsArray);
  }
}

// function createTodo(projectName = "Inbox", title, description, priority) {
//   const todo = new Todo(title, description, priority);
//   const inbox = new Project("Inbox");
//   projectsArray.push(inbox);
//   if (projectName === "") {
//     inbox.addTodos(todo);
//   } else {
//     let project = projectsArray.find((project) => project.name === projectName);
//     if (project) {
//       project.addTodos(todo);
//     } else {
//       const project = new Project(projectName);
//       project.addTodos(todo);
//       projectsArray.push(project);
//       renderProjects();
//     }
//   }
// }

// console.log(todo1);
// const work = new Project("Work");
// const todo1 = new Todo("Get milk", "milk is important", "Urgent");
// work.addTodos(todo1);
// projects.push(work);
// console.log(work.todos);
// console.log(allTodos);
// console.log(projects);

// const game = new Project("Game");
// const playGame = new Todo(
//   "Play MGS Delta",
//   "Get into Grozni Grad",
//   "Important"
// );
// game.addTodos(playGame);
// projects.push(game);
// console.log(game.todos);
// console.log(allTodos);
// console.log(projects);
