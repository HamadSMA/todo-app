class Todo {
  constructor(title, description, priority) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.description = description;
    this.priority = priority;
    if (priority === "Urgent") this.color = "red";
    else if (priority === "Important") this.color = "yellow";
    else if (priority === "Low") this.color = "green";
  }
}

export { Todo };
