import json
from pathlib import Path


DATA_FILE = Path(__file__).with_name("tasks.json")


def load_tasks():
    if not DATA_FILE.exists():
        return []
    try:
        with DATA_FILE.open("r", encoding="utf-8") as file:
            tasks = json.load(file)
    except json.JSONDecodeError as error:
        raise SystemExit(f"ملف المهام تالف: {error}") from error
    if not isinstance(tasks, list):
        raise SystemExit("ملف المهام يجب أن يحتوي قائمة.")
    return tasks


def save_tasks(tasks):
    with DATA_FILE.open("w", encoding="utf-8") as file:
        json.dump(tasks, file, ensure_ascii=False, indent=2)


def add_task(tasks, title):
    title = title.strip()
    if not title:
        raise ValueError("اكتب عنوانًا للمهمة.")
    next_id = max((task["id"] for task in tasks), default=0) + 1
    tasks.append({"id": next_id, "title": title, "done": False})


def show_tasks(tasks):
    if not tasks:
        print("لا توجد مهام بعد.")
        return
    for task in tasks:
        mark = "✓" if task["done"] else " "
        print(f'{task["id"]}. [{mark}] {task["title"]}')


def complete_task(tasks, task_id):
    for task in tasks:
        if task["id"] == task_id:
            task["done"] = True
            return True
    return False


def main():
    tasks = load_tasks()
    while True:
        print("\n1) إضافة  2) عرض  3) إكمال  0) خروج")
        choice = input("اختيارك: ").strip()
        if choice == "1":
            try:
                add_task(tasks, input("عنوان المهمة: "))
                save_tasks(tasks)
                print("تم حفظ المهمة.")
            except ValueError as error:
                print(error)
        elif choice == "2":
            show_tasks(tasks)
        elif choice == "3":
            try:
                task_id = int(input("رقم المهمة: "))
            except ValueError:
                print("اكتب رقمًا صحيحًا.")
                continue
            if complete_task(tasks, task_id):
                save_tasks(tasks)
                print("تم تحديث المهمة.")
            else:
                print("لم أجد هذه المهمة.")
        elif choice == "0":
            break
        else:
            print("اختر 1 أو 2 أو 3 أو 0.")


if __name__ == "__main__":
    main()
