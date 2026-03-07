// Mock database using localStorage
// This can be easily replaced with real tRPC API calls

import { Todo, CreateTodoInput, UpdateTodoInput } from '../types/todo';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'todos';

// Simulate network delay for realistic behavior
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Helper to get todos from localStorage
const getTodosFromStorage = (): Todo[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  
  try {
    const parsed = JSON.parse(data);
    return parsed.map((todo: any) => ({
      ...todo,
      createdAt: new Date(todo.createdAt),
    }));
  } catch {
    return [];
  }
};

// Helper to save todos to localStorage
const saveTodosToStorage = (todos: Todo[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
};

// API-like functions (ready to be replaced with tRPC calls)
export const todoApi = {
  // Get all todos
  getAll: async (): Promise<Todo[]> => {
    await delay(300);
    return getTodosFromStorage();
  },

  // Get single todo by ID
  getById: async (id: string): Promise<Todo | null> => {
    await delay(200);
    const todos = getTodosFromStorage();
    return todos.find(todo => todo.id === id) || null;
  },

  // Create new todo
  create: async (input: CreateTodoInput): Promise<Todo> => {
    await delay(300);
    const todos = getTodosFromStorage();
    
    const newTodo: Todo = {
      id: uuidv4(),
      title: input.title,
      description: input.description,
      completed: false,
      createdAt: new Date(),
    };
    
    todos.unshift(newTodo);
    saveTodosToStorage(todos);
    
    return newTodo;
  },

  // Update existing todo
  update: async (input: UpdateTodoInput): Promise<Todo> => {
    await delay(300);
    const todos = getTodosFromStorage();
    const index = todos.findIndex(todo => todo.id === input.id);
    
    if (index === -1) {
      throw new Error('Todo not found');
    }
    
    const updatedTodo: Todo = {
      ...todos[index],
      ...(input.title !== undefined && { title: input.title }),
      ...(input.description !== undefined && { description: input.description }),
      ...(input.completed !== undefined && { completed: input.completed }),
    };
    
    todos[index] = updatedTodo;
    saveTodosToStorage(todos);
    
    return updatedTodo;
  },

  // Toggle todo completion
  toggle: async (id: string): Promise<Todo> => {
    await delay(200);
    const todos = getTodosFromStorage();
    const index = todos.findIndex(todo => todo.id === id);
    
    if (index === -1) {
      throw new Error('Todo not found');
    }
    
    todos[index].completed = !todos[index].completed;
    saveTodosToStorage(todos);
    
    return todos[index];
  },

  // Delete todo
  delete: async (id: string): Promise<void> => {
    await delay(300);
    const todos = getTodosFromStorage();
    const filtered = todos.filter(todo => todo.id !== id);
    saveTodosToStorage(filtered);
  },

  // Clear completed todos
  clearCompleted: async (): Promise<void> => {
    await delay(300);
    const todos = getTodosFromStorage();
    const filtered = todos.filter(todo => !todo.completed);
    saveTodosToStorage(filtered);
  },
};
