import React, { useState, useMemo } from "react";
import "./CourseForm.css";

// ==========================================
// TYPE DEFINITIONS
// ==========================================

type Lesson = {
  title: string;
  type: "video" | "quiz" | "text";
};

type Module = {
  title: string;
  lessons: Lesson[];
};

type CourseFormData = {
  title: string;
  modules: Module[];
};

type FormErrors = {
  title?: string;
  modules?: Array<{
    title?: string;
    lessons?: Array<{
      title?: string;
      type?: string;
    }>;
  }>;
};

// ==========================================
// MAIN COMPONENT
// ==========================================

export function CourseForm() {
  const [formData, setFormData] = useState<CourseFormData>({
    title: "",
    modules: [
      {
        title: "",
        lessons: [{ title: "", type: "video" }],
      },
    ],
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const totalLessons = 0; // Calculate total lessons across all modules

  // ==========================================
  // VALIDATION
  // ==========================================

  const validateForm = (): boolean => {
    // Implement validation:
    // - Course title: min 3 characters
    // - Module title: min 3 characters
    // - Lesson title: required
    // - At least 1 module required
    // - At least 1 lesson per module required

    return false;
  };

  // ==========================================
  // EVENT HANDLERS
  // ==========================================

  const handleCourseTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Update course title immutably
  };

  const handleAddModule = () => {
    // Add new module with one empty lesson
  };

  const handleRemoveModule = (moduleIndex: number) => {
    // Remove module (prevent if only 1 module left)
  };

  const handleModuleTitleChange = (
    moduleIndex: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    // Update module title immutably
  };

  const handleAddLesson = (moduleIndex: number) => {
    // Add new lesson to specific module
  };

  const handleRemoveLesson = (moduleIndex: number, lessonIndex: number) => {
    // Remove lesson (prevent if only 1 lesson left in module)
  };

  const handleLessonTitleChange = (
    moduleIndex: number,
    lessonIndex: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    // Update lesson title immutably
  };

  const handleLessonTypeChange = (
    moduleIndex: number,
    lessonIndex: number,
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    // Update lesson type immutably
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate form and submit if valid
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="course-form-container">
      <div className="course-form-header">
        <h1>Create Course</h1>
        <p>Build a form to create courses with modules and lessons</p>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Course Title Input */}
        <div className="form-group">
          <label className="form-label">Course Title</label>
          <input
            type="text"
            placeholder="Enter course title"
            className="form-input"
          />
          {/* Display error message if exists */}
        </div>

        {/* Total Lesson Count Display */}
        <div className="total-lessons">Total Lessons: {totalLessons}</div>

        {/* Секция модулей */}
        <h2>Модули</h2>
        <div className="placeholder-box">
          <p>👉 Реализуйте отрисовку модулей здесь</p>
          <p>
            Каждый модуль должен отображать:
            <br />• Поле ввода названия модуля
            <br />• Кнопку удаления (если модулей больше 1)
            <br />• Список уроков (вложенный)
            <br />• Кнопку добавления урока
          </p>
        </div>

        {/* Add Module Button */}
        <button
          type="button"
          onClick={handleAddModule}
          className="btn btn-success mb-20"
        >
          + Add Module
        </button>

        {/* Submit Button */}
        <div>
          <button type="submit" className="btn btn-primary">
            Create Course
          </button>
        </div>
      </form>

      {/* Руководство по реализации */}
      <div className="hints-box">
        <h3>💡 Руководство по реализации:</h3>
        <ul>
          <li>
            <strong>Правила валидации:</strong>
            <br />• Название курса: минимум 3 символа
            <br />• Название модуля: минимум 3 символа
            <br />• Название урока: обязательно (минимум 1 символ)
            <br />• Требуется минимум 1 модуль
            <br />• Требуется минимум 1 урок в каждом модуле
          </li>
          <li>
            <strong>Управление состоянием:</strong> Используйте иммутабельные обновления через spread оператор
          </li>
          <li>
            <strong>Обработка ошибок:</strong> Отображайте сообщения об ошибках под каждым полем
          </li>
          <li>
            <strong>Ограничения:</strong> Запретите удаление последнего модуля или последнего урока
          </li>
          <li>
            <strong>Всего уроков:</strong> Подсчитайте сумму всех уроков во всех модулях
          </li>
          <li>
            <strong>Отправка формы:</strong> Валидируйте перед отправкой, выводите данные в консоль
          </li>
        </ul>

        <div className="example-box">
          <h4>📝 Пример структуры выходных данных:</h4>
          <pre>
{`{
  "title": "Введение в React",
  "modules": [
    {
      "title": "Начало работы",
      "lessons": [
        { "title": "Что такое React?", "type": "video" },
        { "title": "Настройка", "type": "text" }
      ]
    },
    {
      "title": "Продвинутый уровень",
      "lessons": [
        { "title": "Хуки", "type": "video" }
      ]
    }
  ]
}`}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default CourseForm;
