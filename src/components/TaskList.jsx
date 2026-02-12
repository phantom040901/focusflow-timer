import { useState } from 'react';
import { useApp } from '../context/AppContext';

/**
 * TaskList Component
 *
 * A simple task manager that lets you add things to work on during your
 * focus sessions. Tasks are saved to localStorage so they survive refreshes.
 * Only today's tasks are shown to keep the list clean.
 *
 * Features:
 * - Add tasks by typing and pressing Enter (or clicking Add)
 * - Check off completed tasks (they get a strikethrough)
 * - Delete tasks with a button that appears on hover
 * - Clear all completed tasks at once
 */

// Colors for the "Add" button based on session type
const ADD_BUTTON_COLORS = {
  work: 'bg-red-500 hover:bg-red-600',
  shortBreak: 'bg-green-500 hover:bg-green-600',
  longBreak: 'bg-blue-500 hover:bg-blue-600',
};

export default function TaskList({ sessionType }) {
  const { tasks, setTasks } = useApp();
  const [newTaskText, setNewTaskText] = useState('');

  // --- Task Actions ---

  const addTask = () => {
    if (!newTaskText.trim()) return; // Don't add empty tasks
    const task = {
      id: Date.now(), // Simple unique ID using timestamp
      text: newTaskText.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks([...tasks, task]);
    setNewTaskText(''); // Clear the input
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  // Filter to show only today's tasks
  const today = new Date().toDateString();
  const todaysTasks = tasks.filter(task =>
    new Date(task.createdAt).toDateString() === today
  );
  const completedCount = todaysTasks.filter(t => t.completed).length;

  return (
    <div className="mt-6">
      <h3 className="font-semibold text-gray-700 dark:text-gray-300 text-sm mb-3 flex items-center gap-2">
        {/* Clipboard icon */}
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        Session Tasks
        {todaysTasks.length > 0 && (
          <span className="text-xs text-gray-400 dark:text-gray-500 font-normal">
            ({completedCount}/{todaysTasks.length})
          </span>
        )}
      </h3>

      {/* Add task input */}
      <div className="flex gap-2 mb-3">
        <input
          type="text"
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
          placeholder="What are you working on?"
          className="flex-1 px-3 py-2 rounded-lg border border-gray-200
            dark:border-gray-600 dark:bg-gray-700/50 dark:text-gray-100
            text-sm focus:outline-none focus:ring-2 focus:ring-opacity-50
            focus:ring-gray-300 dark:focus:ring-gray-500
            placeholder-gray-400 dark:placeholder-gray-500"
        />
        <button
          onClick={addTask}
          className={`px-4 py-2 text-white text-sm font-medium rounded-lg
            transition-colors cursor-pointer ${ADD_BUTTON_COLORS[sessionType]}`}
        >
          Add
        </button>
      </div>

      {/* Task list */}
      {todaysTasks.length > 0 ? (
        <div className="space-y-1.5">
          {todaysTasks.map(task => (
            <div
              key={task.id}
              className="flex items-center gap-2.5 px-3 py-2
                bg-white/60 dark:bg-gray-700/40 rounded-lg group
                hover:bg-white/80 dark:hover:bg-gray-700/60 transition-colors"
            >
              {/* Checkbox */}
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                className="w-4 h-4 rounded border-gray-300 dark:border-gray-500
                  accent-current cursor-pointer shrink-0"
              />
              {/* Task text */}
              <span className={`flex-1 text-sm transition-colors ${
                task.completed
                  ? 'line-through text-gray-400 dark:text-gray-500'
                  : 'text-gray-700 dark:text-gray-200'
              }`}>
                {task.text}
              </span>
              {/* Delete button (shows on hover) */}
              <button
                onClick={() => deleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 text-gray-400
                  hover:text-red-500 dark:hover:text-red-400 transition-all
                  cursor-pointer p-1"
                aria-label={`Delete task: ${task.text}`}
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}

          {/* Clear completed button */}
          {completedCount > 0 && (
            <button
              onClick={clearCompleted}
              className="text-xs text-gray-400 hover:text-gray-600
                dark:hover:text-gray-300 mt-2 cursor-pointer transition-colors"
            >
              Clear {completedCount} completed
            </button>
          )}
        </div>
      ) : (
        <p className="text-xs text-gray-400 dark:text-gray-500 text-center py-2">
          No tasks yet. Add one to stay focused!
        </p>
      )}
    </div>
  );
}
