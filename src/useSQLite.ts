// declare module 'sql.js'; // Hakikisha umeunda src/sqljs.d.ts kama bado hauna type
import initSqlJs from 'sql.js';
import { useEffect, useRef, useState } from 'react';
import type { Todo } from './types';

export function useSQLite(dbName: string = 'todos-db') {
  const [ready, setReady] = useState(false);
  const dbRef = useRef<any>(null); // Use 'any' for simplicity

  // Helper to save db to localStorage
  const saveDb = (db: any) => {
    const data = db.export();
    localStorage.setItem(dbName, JSON.stringify(Array.from(data)));
  };

  // Initialize the database
  useEffect(() => {
    const loadDb = async () => {
      try {
        const SQL = await initSqlJs({ locateFile: (file: string) => `/${file}` });
        let db: any;

        const stored = localStorage.getItem(dbName);
        if (stored) {
          const u8 = new Uint8Array(JSON.parse(stored));
          db = new SQL.Database(u8);
        } else {
          db = new SQL.Database();
          db.run(`
            CREATE TABLE IF NOT EXISTS todos (
              id TEXT PRIMARY KEY,
              text TEXT,
              completed INTEGER,
              createdAt INTEGER,
              completedAt INTEGER
            );
          `);
          saveDb(db);
        }

        dbRef.current = db;
        setReady(true);
      } catch (err) {
        console.error("Failed to initialize SQLite:", err);
      }
    };

    loadDb();
  }, [dbName]);

  // CRUD operations
  const getTodos = (): Todo[] => {
    if (!dbRef.current) return [];
    const res = dbRef.current.exec('SELECT * FROM todos ORDER BY createdAt DESC');
    if (!res[0]) return [];
    return res[0].values.map((v: any[]) => ({
      id: v[0] as string,
      text: v[1] as string,
      completed: Boolean(v[2]),
      createdAt: Number(v[3]),
      completedAt: v[4] ? Number(v[4]) : undefined
    }));
  };

  const addTodo = (todo: Todo) => {
    if (!dbRef.current) return;
    dbRef.current.run(
      'INSERT INTO todos (id, text, completed, createdAt, completedAt) VALUES (?, ?, ?, ?, ?)',
      [todo.id, todo.text, todo.completed ? 1 : 0, todo.createdAt, todo.completedAt ?? null]
    );
    saveDb(dbRef.current);
  };

  const updateTodo = (todo: Todo) => {
    if (!dbRef.current) return;
    dbRef.current.run(
      'UPDATE todos SET text=?, completed=?, completedAt=? WHERE id=?',
      [todo.text, todo.completed ? 1 : 0, todo.completedAt ?? null, todo.id]
    );
    saveDb(dbRef.current);
  };

  const deleteTodo = (id: string) => {
    if (!dbRef.current) return;
    dbRef.current.run('DELETE FROM todos WHERE id=?', [id]);
    saveDb(dbRef.current);
  };

  const clearCompleted = () => {
    if (!dbRef.current) return;
    dbRef.current.run('DELETE FROM todos WHERE completed=1');
    saveDb(dbRef.current);
  };

  return { ready, getTodos, addTodo, updateTodo, deleteTodo, clearCompleted };
}
