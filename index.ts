import { addTask, listTasks, completeTask, deleteTask as removeTask } from "./task";

const command = process.argv[2];
const args = process.argv.slice(3);

try {
  switch (command) {
    case "add":
      add(args);
      break;
    case "list":
      list();
      break;
    case "complete":
      complete(args);
      break;
    case "delete":
      del(args);
      break;
    default:
      console.log("Available commands:");
      console.log("  add <title>     Add a new task");
      console.log("  list            List all tasks");
      console.log("  complete <id>   Mark a task as done");
      console.log("  delete <id>     Remove a task");
      process.exit(1);
  }
} catch (err) {
  console.log(err instanceof Error ? err.message : String(err));
  process.exit(1);
}

function add(args: string[]): void {
  if (!args[0]) {
    console.log("Usage: add <title>");
    process.exit(1);
  }
  const task = addTask(args[0]);
  console.log(`Added task #${task.id}: "${task.title}"`);
}

function list(): void {
  const tasks = listTasks();
  if (tasks.length === 0) {
    console.log("No tasks yet. Use add to create one.");
    return;
  }
  const titleWidth = Math.max(5, ...tasks.map((t) => t.title.length));
  const header = `${"ID".padEnd(4)}  ${"Title".padEnd(titleWidth)}  Status`;
  const divider = "-".repeat(header.length);
  console.log(header);
  console.log(divider);
  for (const task of tasks) {
    const status = task.done ? "done" : "pending";
    console.log(`${String(task.id).padEnd(4)}  ${task.title.padEnd(titleWidth)}  ${status}`);
  }
}

function complete(args: string[]): void {
  const id = parseId(args[0], "complete");
  const task = completeTask(id);
  console.log(`Task #${task.id} marked as done: "${task.title}"`);
}

function del(args: string[]): void {
  const id = parseId(args[0], "delete");
  const task = removeTask(id);
  console.log(`Deleted task #${task.id}: "${task.title}"`);
}

function parseId(raw: string | undefined, cmd: string): number {
  const id = Number(raw);
  if (!raw || !Number.isInteger(id) || id <= 0) {
    console.log(`Usage: ${cmd} <id>`);
    process.exit(1);
  }
  return id;
}
