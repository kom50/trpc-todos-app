import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TodoForm } from './components/todo/TodoForm';
import { TodoList } from './components/todo/TodoList';
import { CheckSquare, Sparkles } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { trpc, createTRPCClient } from './lib/trpc';

interface TRPCProviderProps {
  children: ReactNode;
}

/**
 * tRPC + React Query Provider
 * Wraps the app with necessary providers for tRPC
 */
export function TRPCProvider({ children }: TRPCProviderProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 5 * 1000, // 5 seconds
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  const [trpcClient] = useState(() => createTRPCClient());

  return (
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </trpc.Provider>
  );
}



const App: React.FC = () => {
  return (
    <TRPCProvider>
      <div className="min-h-screen  from-slate-50 via-white to-indigo-50">
        {/* Decorative background elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 opacity-60 blur-3xl" />
          <div className="absolute top-1/2 -left-40 h-80 w-80 rounded-full bg-gradient-to-br from-blue-100 to-cyan-100 opacity-60 blur-3xl" />
          <div className="absolute -bottom-40 right-1/3 h-80 w-80 rounded-full bg-gradient-to-br from-emerald-100 to-teal-100 opacity-60 blur-3xl" />
        </div>

        {/* Main content */}
        <div className="relative">
          {/* Header */}
          <header className="border-b border-slate-200/60 bg-white/80 backdrop-blur-xl sticky top-0 z-50">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
              <div className="flex h-16 items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/30">
                    <CheckSquare className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h1 className="text-lg font-bold text-slate-900">TaskFlow</h1>
                    <p className="text-xs text-slate-500">Modern Todo App</p>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Main */}
          <main className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            {/* Hero section */}
            <div className="mb-10 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                Organize your day
              </h2>
              <p className="mt-3 text-lg text-slate-500 max-w-lg mx-auto">
                A beautiful and efficient way to manage your tasks.
              </p>
            </div>

            {/* Todo Form */}
            <TodoForm />

            {/* Todo List */}
            <TodoList />
          </main>

          {/* Footer */}

        </div>
      </div>
    </TRPCProvider>

  );
};

export default App;
