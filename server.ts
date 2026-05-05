import express, { Request, Response } from "express";
import { addTask, listTasks, completeTask, deleteTask } from "./task";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/tasks", (_req: Request, res: Response) => {
  res.json(listTasks());
});

app.post("/tasks", (req: Request, res: Response) => {
  const { title } = req.body as { title?: string };
  if (!title) {
    res.status(400).json({ error: "title is required" });
    return;
  }
  const task = addTask(title);
  res.status(201).json(task);
});

app.patch("/tasks/:id/complete", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: "id must be a positive integer" });
    return;
  }
  try {
    const task = completeTask(id);
    res.json(task);
  } catch (err) {
    res.status(404).json({ error: err instanceof Error ? err.message : String(err) });
  }
});

app.delete("/tasks/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: "id must be a positive integer" });
    return;
  }
  try {
    const task = deleteTask(id);
    res.json(task);
  } catch (err) {
    res.status(404).json({ error: err instanceof Error ? err.message : String(err) });
  }
});

app.listen(PORT, () => {
  console.log(`Task manager API running on port ${PORT}`);
});
