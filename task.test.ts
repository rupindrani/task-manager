import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import * as fs from "fs";
import { addTask, completeTask, deleteTask } from "./task";

const TASKS_FILE = "tasks.json";

function cleanup() {
  if (fs.existsSync(TASKS_FILE)) fs.rmSync(TASKS_FILE);
}

beforeEach(cleanup);
afterEach(cleanup);

test("adding a task creates it in tasks.json", () => {
  addTask("Buy milk");

  const tasks = JSON.parse(fs.readFileSync(TASKS_FILE, "utf-8"));
  assert.equal(tasks.length, 1);
  assert.equal(tasks[0].title, "Buy milk");
  assert.equal(tasks[0].done, false);
  assert.ok(tasks[0].id);
  assert.ok(tasks[0].createdAt);
});

test("completing a task sets done to true", () => {
  addTask("Read book");
  const { id } = JSON.parse(fs.readFileSync(TASKS_FILE, "utf-8"))[0];
  completeTask(id);

  const tasks = JSON.parse(fs.readFileSync(TASKS_FILE, "utf-8"));
  assert.equal(tasks[0].done, true);
});

test("deleting a task removes it", () => {
  addTask("Clean house");
  const { id } = JSON.parse(fs.readFileSync(TASKS_FILE, "utf-8"))[0];
  deleteTask(id);

  const tasks = JSON.parse(fs.readFileSync(TASKS_FILE, "utf-8"));
  assert.equal(tasks.length, 0);
});
