from task_service import TaskService


def main():
    service = TaskService()
    service.add("اكتب متطلبًا واضحًا")
    service.add("اختبر حالة الفشل")
    for task in service.list_all():
        print(f'{task["id"]}. {task["title"]}')


if __name__ == "__main__":
    main()
