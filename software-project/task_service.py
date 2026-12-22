class TaskService:
    def __init__(self):
        self._tasks = []
        self._next_id = 1

    def add(self, title):
        if not isinstance(title, str) or not title.strip():
            raise ValueError("عنوان المهمة مطلوب.")
        task = {"id": self._next_id, "title": title.strip(), "done": False}
        self._next_id += 1
        self._tasks.append(task)
        return task.copy()

    def list_all(self):
        return [task.copy() for task in self._tasks]

    def complete(self, task_id):
        for task in self._tasks:
            if task["id"] == task_id:
                task["done"] = True
                return task.copy()
        raise KeyError(f"المهمة {task_id} غير موجودة.")
