import * as fs from "fs";

const TASKS_FILE = "tasks.json";

export interface Task {
  id: number;
  title: string;
  done: boolean;
  createdAt: string;
}

export function readTasks(): Task[] {
  if (!fs.existsSync(TASKS_FILE)) {
    fs.writeFileSync(TASKS_FILE, "[]", "utf-8");
  }
  return JSON.parse(fs.readFileSync(TASKS_FILE, "utf-8")) as Task[];
}

function writeTasks(tasks: Task[]): void {
  fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2), "utf-8");
}

export function addTask(title: string): Task {
  const tasks = readTasks();
  const id = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
  const task: Task = { id, title, done: false, createdAt: new Date().toISOString() };
  tasks.push(task);
  writeTasks(tasks);
  return task;
}

export function listTasks(): Task[] {
  return readTasks();
}

export function completeTask(id: number): Task {
  const tasks = readTasks();
  const task = tasks.find((t) => t.id === id);
  if (!task) throw new Error(`No task found with ID ${id}.`);
  task.done = true;
  writeTasks(tasks);
  return task;
}

export function deleteTask(id: number): Task {
  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) throw new Error(`No task found with ID ${id}.`);
  const [removed] = tasks.splice(index, 1);
  writeTasks(tasks);
  return removed;
}
