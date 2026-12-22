import unittest

from task_service import TaskService


class TaskServiceTests(unittest.TestCase):
    def setUp(self):
        self.service = TaskService()

    def test_add_and_list_returns_a_copy(self):
        task = self.service.add("  تعلم الاختبارات  ")
        self.assertEqual(task, {"id": 1, "title": "تعلم الاختبارات", "done": False})
        task["title"] = "تغيير خارجي"
        self.assertEqual(self.service.list_all()[0]["title"], "تعلم الاختبارات")

    def test_add_rejects_empty_title(self):
        with self.assertRaises(ValueError):
            self.service.add("  ")

    def test_complete_rejects_unknown_id(self):
        with self.assertRaises(KeyError):
            self.service.complete(99)

    def test_complete_marks_matching_task(self):
        task = self.service.add("اكتب اختبارًا")
        completed = self.service.complete(task["id"])
        self.assertTrue(completed["done"])


if __name__ == "__main__":
    unittest.main()
