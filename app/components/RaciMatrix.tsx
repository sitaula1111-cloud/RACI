"use client";

import { useId, useMemo, useState } from "react";
import { CYCLE, RACI_DEFINITIONS, RaciLetter } from "../lib/raci";

type Grid = Record<string, RaciLetter>;

const key = (row: number, col: number) => `${row}-${col}`;

const DEFAULT_ROLES = ["Product Manager", "Designer", "Engineer", "QA Lead"];

const DEFAULT_TASKS = [
  "Define requirements",
  "Design UI",
  "Build feature",
  "Test & QA",
  "Launch",
];

const DEFAULT_GRID: Grid = {
  "0-0": "A",
  "0-1": "C",
  "0-2": "R",
  "0-3": "I",
  "1-0": "C",
  "1-1": "R",
  "1-2": "C",
  "1-3": "I",
  "2-0": "A",
  "2-1": "C",
  "2-2": "R",
  "2-3": "I",
  "3-0": "A",
  "3-1": "I",
  "3-2": "C",
  "3-3": "R",
  "4-0": "A",
  "4-1": "I",
  "4-2": "R",
  "4-3": "C",
};

const cellClasses: Record<RaciLetter, string> = {
  R: "bg-sky-500/15 text-sky-700 ring-sky-500/40 dark:text-sky-300",
  A: "bg-violet-500/15 text-violet-700 ring-violet-500/40 dark:text-violet-300",
  C: "bg-amber-500/15 text-amber-700 ring-amber-500/40 dark:text-amber-300",
  I: "bg-emerald-500/15 text-emerald-700 ring-emerald-500/40 dark:text-emerald-300",
};

export default function RaciMatrix() {
  const [roles, setRoles] = useState<string[]>(DEFAULT_ROLES);
  const [tasks, setTasks] = useState<string[]>(DEFAULT_TASKS);
  const [grid, setGrid] = useState<Grid>(DEFAULT_GRID);
  const headingId = useId();

  const accountableCounts = useMemo(() => {
    return tasks.map((_, row) =>
      roles.reduce((count, __, col) => {
        return grid[key(row, col)] === "A" ? count + 1 : count;
      }, 0)
    );
  }, [tasks, roles, grid]);

  function cycleCell(row: number, col: number) {
    const current = grid[key(row, col)] ?? null;
    const idx = CYCLE.indexOf(current);
    const next = CYCLE[(idx + 1) % CYCLE.length];
    setGrid((prev) => {
      const copy = { ...prev };
      if (next === null) {
        delete copy[key(row, col)];
      } else {
        copy[key(row, col)] = next;
      }
      return copy;
    });
  }

  function renameRole(col: number, value: string) {
    setRoles((prev) => prev.map((r, i) => (i === col ? value : r)));
  }

  function renameTask(row: number, value: string) {
    setTasks((prev) => prev.map((t, i) => (i === row ? value : t)));
  }

  function addRole() {
    setRoles((prev) => [...prev, `Role ${prev.length + 1}`]);
  }

  function addTask() {
    setTasks((prev) => [...prev, `New task ${prev.length + 1}`]);
  }

  function removeRole(col: number) {
    setRoles((prev) => prev.filter((_, i) => i !== col));
    setGrid((prev) => {
      const copy: Grid = {};
      Object.entries(prev).forEach(([k, v]) => {
        const [r, c] = k.split("-").map(Number);
        if (c === col) return;
        const newCol = c > col ? c - 1 : c;
        copy[key(r, newCol)] = v;
      });
      return copy;
    });
  }

  function removeTask(row: number) {
    setTasks((prev) => prev.filter((_, i) => i !== row));
    setGrid((prev) => {
      const copy: Grid = {};
      Object.entries(prev).forEach(([k, v]) => {
        const [r, c] = k.split("-").map(Number);
        if (r === row) return;
        const newRow = r > row ? r - 1 : r;
        copy[key(newRow, c)] = v;
      });
      return copy;
    });
  }

  function resetSample() {
    setRoles(DEFAULT_ROLES);
    setTasks(DEFAULT_TASKS);
    setGrid(DEFAULT_GRID);
  }

  function clearAll() {
    setGrid({});
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 id={headingId} className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Try it yourself
          </h3>
          <p className="mt-1 max-w-md text-sm text-zinc-600 dark:text-zinc-400">
            Click a cell to cycle{" "}
            <span className="font-medium">R → A → C → I → blank</span>. Rename
            tasks, roles, add or remove either.
          </p>
        </div>
        <div className="flex gap-2 text-sm">
          <button
            onClick={resetSample}
            className="rounded-full border border-zinc-300 px-3 py-1.5 font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Reset sample
          </button>
          <button
            onClick={clearAll}
            className="rounded-full border border-zinc-300 px-3 py-1.5 font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Clear cells
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-zinc-200/80 bg-white/60 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/60">
        <table
          aria-labelledby={headingId}
          className="w-full min-w-[640px] border-collapse text-sm"
        >
          <thead>
            <tr>
              <th className="sticky left-0 min-w-[180px] border-b border-zinc-200 bg-zinc-50/90 px-4 py-3 text-left font-semibold text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-400">
                Task \ Role
              </th>
              {roles.map((role, col) => (
                <th
                  key={col}
                  className="group min-w-[140px] border-b border-l border-zinc-200 px-3 py-3 text-left font-semibold dark:border-zinc-800"
                >
                  <div className="flex items-center gap-1">
                    <input
                      value={role}
                      onChange={(e) => renameRole(col, e.target.value)}
                      className="w-full min-w-0 rounded-md bg-transparent px-1 py-0.5 font-semibold text-zinc-800 outline-none focus:bg-white focus:ring-2 focus:ring-indigo-400 dark:text-zinc-100 dark:focus:bg-zinc-800"
                    />
                    <button
                      onClick={() => removeRole(col)}
                      aria-label={`Remove role ${role}`}
                      className="shrink-0 rounded-full px-1.5 text-zinc-400 opacity-0 transition-opacity hover:bg-red-500/10 hover:text-red-500 group-hover:opacity-100"
                    >
                      ×
                    </button>
                  </div>
                </th>
              ))}
              <th className="border-b border-l border-zinc-200 px-2 py-3 dark:border-zinc-800">
                <button
                  onClick={addRole}
                  className="rounded-full border border-dashed border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-500 transition-colors hover:border-indigo-400 hover:text-indigo-500 dark:border-zinc-700 dark:text-zinc-400"
                >
                  + Role
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task, row) => {
              const aCount = accountableCounts[row];
              const invalid = aCount !== 1;
              return (
                <tr key={row} className="group/row">
                  <td className="sticky left-0 border-b border-zinc-200 bg-white/90 px-4 py-2 dark:border-zinc-800 dark:bg-zinc-900/90">
                    <div className="flex items-center gap-1">
                      <input
                        value={task}
                        onChange={(e) => renameTask(row, e.target.value)}
                        className="w-full min-w-0 rounded-md bg-transparent px-1 py-0.5 text-zinc-800 outline-none focus:bg-zinc-50 focus:ring-2 focus:ring-indigo-400 dark:text-zinc-100 dark:focus:bg-zinc-800"
                      />
                      <button
                        onClick={() => removeTask(row)}
                        aria-label={`Remove task ${task}`}
                        className="shrink-0 rounded-full px-1.5 text-zinc-400 opacity-0 transition-opacity hover:bg-red-500/10 hover:text-red-500 group-hover/row:opacity-100"
                      >
                        ×
                      </button>
                      {invalid && (
                        <span
                          title={
                            aCount === 0
                              ? "No Accountable assigned"
                              : `${aCount} Accountable roles assigned — should be exactly 1`
                          }
                          className="ml-auto shrink-0 rounded-full bg-red-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-red-500"
                        >
                          {aCount === 0 ? "no A" : `${aCount}× A`}
                        </span>
                      )}
                    </div>
                  </td>
                  {roles.map((_, col) => {
                    const value = grid[key(row, col)];
                    return (
                      <td
                        key={col}
                        className="border-b border-l border-zinc-200 p-1.5 text-center dark:border-zinc-800"
                      >
                        <button
                          onClick={() => cycleCell(row, col)}
                          className={`flex h-10 w-full items-center justify-center rounded-lg text-sm font-bold ring-1 ring-inset transition-all hover:scale-[1.03] ${
                            value
                              ? cellClasses[value]
                              : "text-zinc-300 ring-zinc-200 hover:bg-zinc-50 dark:text-zinc-700 dark:ring-zinc-800 dark:hover:bg-zinc-800/60"
                          }`}
                        >
                          {value ?? "—"}
                        </button>
                      </td>
                    );
                  })}
                  <td className="border-b border-l border-zinc-200 dark:border-zinc-800" />
                </tr>
              );
            })}
            <tr>
              <td className="sticky left-0 bg-white/90 px-4 py-2.5 dark:bg-zinc-900/90">
                <button
                  onClick={addTask}
                  className="rounded-full border border-dashed border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-500 transition-colors hover:border-indigo-400 hover:text-indigo-500 dark:border-zinc-700 dark:text-zinc-400"
                >
                  + Task
                </button>
              </td>
              {roles.map((_, col) => (
                <td key={col} className="border-l border-zinc-200 dark:border-zinc-800" />
              ))}
              <td />
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-500 dark:text-zinc-400">
        {RACI_DEFINITIONS.map((def) => (
          <div key={def.letter} className="flex items-center gap-1.5">
            <span className={`h-2.5 w-2.5 rounded-full ${def.solid}`} />
            <span>
              <span className="font-semibold">{def.letter}</span> · {def.label}
            </span>
          </div>
        ))}
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
          <span>flag: task missing exactly one Accountable</span>
        </div>
      </div>
    </div>
  );
}
