import {useEffect, useState, FormEvent} from 'react';
import {
  Check,
  ExternalLink,
  Pencil,
  Plus,
  Terminal,
  Trash2,
  X,
} from 'lucide-react';
import {ProjectItem} from '../data/portfolio';

interface ProjectDemoModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

interface ExpenseEntry {
  id: number;
  title: string;
  amount: number;
}

interface TodoEntry {
  id: string;
  text: string;
  completed: boolean;
}

const INITIAL_EXPENSES: ExpenseEntry[] = [
  {id: 1, title: 'Textbooks & Lab Notes', amount: 450},
  {id: 2, title: 'Metro Commute Pass', amount: 180},
  {id: 3, title: 'Coffee & Snacks', amount: 95},
];

const INITIAL_TODOS: TodoEntry[] = [
  {id: 't-1', text: 'Review Python data structures notes', completed: true},
  {id: 't-2', text: 'Push Expense Tracker updates to GitHub', completed: false},
  {id: 't-3', text: 'Prepare AIML lab assignment submission', completed: false},
];

const STORAGE_KEY = 'chandu_portfolio_todo_demo_v1';

export function ProjectDemoModal({project, onClose}: ProjectDemoModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-zinc-800 bg-[#111114] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-zinc-800/80 px-6 py-4">
          <div>
            <p className="text-xs font-medium text-[#F2B705]">
              Interactive Preview · {project.title}
            </p>
            <h3
              id="demo-modal-title"
              className="mt-0.5 font-display text-lg font-semibold text-zinc-100"
            >
              {project.demoType === 'cli'
                ? 'Python Expense Tracker CLI Simulator'
                : 'To-Do List — Live CRUD Application'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-[#18181C] text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          {project.demoType === 'cli' ? (
            <ExpenseCliSimulator githubUrl={project.githubUrl} />
          ) : (
            <TodoCrudApp />
          )}
        </div>
      </div>
    </div>
  );
}

function ExpenseCliSimulator({githubUrl}: {githubUrl?: string}) {
  const [expenses, setExpenses] = useState<ExpenseEntry[]>(INITIAL_EXPENSES);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  const total = expenses.reduce((acc, item) => acc + item.amount, 0);

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    const num = Number(amount);
    if (!trimmed) {
      setError('Please enter an expense description.');
      return;
    }
    if (!Number.isFinite(num) || num <= 0) {
      setError('Please enter an amount greater than 0.');
      return;
    }
    setError('');
    setExpenses((prev) => [...prev, {id: Date.now(), title: trimmed, amount: num}]);
    setTitle('');
    setAmount('');
  };

  return (
    <div className="space-y-5">
      <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#050505]">
        <div className="flex items-center justify-between border-b border-zinc-800/80 px-4 py-2.5 text-xs text-zinc-400">
          <span className="inline-flex items-center gap-2 font-mono">
            <Terminal className="h-3.5 w-3.5 text-[#F2B705]" />
            python expense_tracker.py
          </span>
          <span className="font-mono text-zinc-500">CLI Session</span>
        </div>

        <div className="max-h-56 overflow-y-auto p-4 font-mono text-xs leading-relaxed sm:text-sm">
          <div className="text-zinc-400">$ python expense_tracker.py</div>
          <div className="mt-2 text-zinc-200">--- Recorded Expenses ---</div>

          {expenses.length === 0 ? (
            <div className="mt-2 text-zinc-500">No expenses recorded yet.</div>
          ) : (
            <div className="mt-2 space-y-1.5">
              {expenses.map((item, idx) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 text-zinc-300"
                >
                  <span className="truncate">
                    {idx + 1}. {item.title}
                  </span>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="tabular-nums text-zinc-100">
                      ₹{item.amount.toFixed(2)}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setExpenses((prev) => prev.filter((x) => x.id !== item.id))
                      }
                      aria-label={`Remove ${item.title}`}
                      className="text-zinc-500 transition-colors hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-3 flex items-center justify-between border-t border-zinc-800/90 pt-3 text-sm font-medium text-[#F2B705]">
            <span>Total Expenses:</span>
            <span className="tabular-nums">₹{total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <form onSubmit={handleAdd} className="grid grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="sm:col-span-6">
          <label htmlFor="cli-expense-title" className="sr-only">
            Expense description
          </label>
          <input
            id="cli-expense-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Expense description (e.g. Lunch)"
            className="min-h-[42px] w-full rounded-lg border border-zinc-800 bg-[#050505] px-3.5 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[#F2B705] focus:outline-none"
          />
        </div>
        <div className="sm:col-span-3">
          <label htmlFor="cli-expense-amount" className="sr-only">
            Amount
          </label>
          <input
            id="cli-expense-amount"
            type="number"
            min="1"
            step="any"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount"
            className="min-h-[42px] w-full rounded-lg border border-zinc-800 bg-[#050505] px-3.5 py-2 font-mono text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[#F2B705] focus:outline-none"
          />
        </div>
        <div className="sm:col-span-3">
          <button
            type="submit"
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#F2B705] px-4 py-2 text-sm font-semibold text-zinc-950 transition-colors hover:bg-[#ffca28]"
          >
            <Plus className="h-4 w-4" />
            <span>Add</span>
          </button>
        </div>
      </form>

      {error && <p className="text-xs text-rose-400">{error}</p>}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/80 pt-4 text-xs text-zinc-400">
        <span>Simulated terminal view of the Python CLI logic.</span>
        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[#F2B705] hover:underline"
          >
            <span>View Source on GitHub</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}

function TodoCrudApp() {
  const [todos, setTodos] = useState<TodoEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage read failures
    }
    return INITIAL_TODOS;
  });
  const [newText, setNewText] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'done'>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // ignore storage write failures
    }
  }, [todos]);

  const handleCreate = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newText.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      {id: `t-${Date.now()}`, text: trimmed, completed: false},
      ...prev,
    ]);
    setNewText('');
  };

  const handleToggle = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? {...t, completed: !t.completed} : t)),
    );
  };

  const handleStartEdit = (item: TodoEntry) => {
    setEditingId(item.id);
    setEditingText(item.text);
  };

  const handleSaveEdit = (id: string) => {
    const trimmed = editingText.trim();
    if (trimmed) {
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? {...t, text: trimmed} : t)),
      );
    }
    setEditingId(null);
    setEditingText('');
  };

  const handleDelete = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const visibleTodos = todos.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'done') return t.completed;
    return true;
  });

  const remainingCount = todos.filter((t) => !t.completed).length;

  return (
    <div className="space-y-4">
      <form onSubmit={handleCreate} className="flex gap-2.5">
        <label htmlFor="todo-new-input" className="sr-only">
          Add new task
        </label>
        <input
          id="todo-new-input"
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          placeholder="Add a new task..."
          className="min-h-[42px] flex-1 rounded-lg border border-zinc-800 bg-[#050505] px-3.5 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[#F2B705] focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#F2B705] px-4 py-2 text-sm font-semibold text-zinc-950 whitespace-nowrap shrink-0 transition-colors hover:bg-[#ffca28]"
        >
          <Plus className="h-4 w-4" />
          <span>Add Task</span>
        </button>
      </form>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-[#050505] p-1">
          {(['all', 'active', 'done'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-md px-3 py-1 text-xs font-medium capitalize transition-colors ${
                filter === tab
                  ? 'bg-zinc-800 text-zinc-100'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs text-zinc-400 tabular-nums">
          {remainingCount} pending · {todos.length} total
        </span>
      </div>

      {/* Task List */}
      <div className="max-h-60 divide-y divide-zinc-800/80 overflow-y-auto rounded-xl border border-zinc-800 bg-[#050505]">
        {visibleTodos.length === 0 ? (
          <div className="p-6 text-center text-sm text-zinc-500">
            No tasks in this view. Add one above to test Create, Update, and Delete.
          </div>
        ) : (
          visibleTodos.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 px-4 py-3"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleToggle(item.id)}
                  aria-label={
                    item.completed ? 'Mark task as active' : 'Mark task as completed'
                  }
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                    item.completed
                      ? 'border-[#F2B705] bg-[#F2B705] text-zinc-950'
                      : 'border-zinc-600 hover:border-zinc-400'
                  }`}
                >
                  {item.completed && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                </button>

                {editingId === item.id ? (
                  <input
                    type="text"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSaveEdit(item.id);
                      if (e.key === 'Escape') setEditingId(null);
                    }}
                    autoFocus
                    className="w-full rounded border border-[#F2B705] bg-[#111114] px-2.5 py-1 text-sm text-zinc-100 focus:outline-none"
                  />
                ) : (
                  <span
                    className={`truncate text-sm ${
                      item.completed ? 'text-zinc-500 line-through' : 'text-zinc-200'
                    }`}
                  >
                    {item.text}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {editingId === item.id ? (
                  <button
                    type="button"
                    onClick={() => handleSaveEdit(item.id)}
                    className="rounded px-2.5 py-1 text-xs font-medium text-[#F2B705] hover:bg-zinc-900"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleStartEdit(item)}
                    aria-label={`Edit ${item.text}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-zinc-100"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  aria-label={`Delete ${item.text}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
