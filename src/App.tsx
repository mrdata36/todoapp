import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import { Filters } from './components/Filters';
import { useSQLite } from './useSQLite';
import type { Todo, FilterType } from './types';
import { useLocalStorage } from './useLocalStorage';

function App() {
  const { ready, getTodos, addTodo, updateTodo, deleteTodo, clearCompleted: clearCompletedFromDb } = useSQLite();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'light');

  useEffect(() => {
    if (ready) setTodos(getTodos());
  }, [ready, getTodos]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const handleAdd = (text: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    addTodo(newTodo);
    setTodos(getTodos());

    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Task Added', { body: text });
    } else if ('Notification' in window && Notification.permission !== 'denied') {
      Notification.requestPermission().catch(err => console.error(err));
    }
  };

  const handleToggle = (id: string) => {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;
    const updated = { ...todo, completed: !todo.completed, completedAt: !todo.completed ? Date.now() : undefined };
    updateTodo(updated);
    setTodos(getTodos());
  };

  const handleDelete = (id: string) => {
    deleteTodo(id);
    setTodos(getTodos());
  };

  const handleEdit = (id: string, newText: string) => {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;
    const updated = { ...todo, text: newText };
    updateTodo(updated);
    setTodos(getTodos());
  };

  const handleClearCompleted = () => {
    clearCompletedFromDb();
    setTodos(getTodos());
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <Header theme={theme} toggleTheme={toggleTheme} />
        
        <main>
          <TodoInput onAdd={handleAdd} />
          
          <TodoList
            todos={filteredTodos}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />

          <Filters
            currentFilter={filter}
            setFilter={setFilter}
            activeCount={activeCount}
            onClearCompleted={handleClearCompleted}
          />
        </main>
      </div>
    </div>
  );
}

export default App;