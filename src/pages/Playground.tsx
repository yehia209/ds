/**
 * Playground Page - Free-form SQL Editor
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Sparkles, BookOpen } from 'lucide-react';
import SQLEditor from '../components/SQLEditor';
import { sampleTables } from '../lib/sqlRunner';

export default function Playground() {
  const [query, setQuery] = useState(`-- Welcome to the SQL Playground! 🎮
-- Try your queries on the sample database below.
-- Available tables: Employees, Departments, Projects, Orders

SELECT e.Name, e.Salary, d.DeptName, d.Location
FROM Employees e
INNER JOIN Departments d ON e.Department = d.DeptID
ORDER BY e.Salary DESC;`);

  const examples = [
    {
      name: '📊 Top Earners',
      query: 'SELECT Name, Salary FROM Employees ORDER BY Salary DESC LIMIT 5',
    },
    {
      name: '📁 Dept Count',
      query: 'SELECT Department, COUNT(*) as Total FROM Employees GROUP BY Department',
    },
    {
      name: '💰 Avg by Dept',
      query: 'SELECT Department, AVG(Salary) as AvgSal FROM Employees GROUP BY Department ORDER BY AvgSal DESC',
    },
    {
      name: '🔗 Join Example',
      query: 'SELECT e.Name, d.DeptName, d.Location FROM Employees e JOIN Departments d ON e.Department = d.DeptID',
    },
    {
      name: '🎯 Filter',
      query: "SELECT * FROM Employees WHERE Salary > 70000 AND Department = 'IT'",
    },
    {
      name: '🧮 Aggregate',
      query: 'SELECT COUNT(*) as Total, AVG(Salary) as AvgSal, MAX(Salary) as Max, MIN(Salary) as Min FROM Employees',
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-500/30 mb-4">
            <Code2 className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-cyan-300">Interactive SQL Environment</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-4">
            SQL <span className="text-gradient">Playground</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Write, run, and experiment with SQL queries. Powered by a real in-browser SQL engine.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Editor */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-strong rounded-2xl p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                <h2 className="font-bold">Query Editor</h2>
              </div>
              <SQLEditor initialQuery={query} />
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Tables */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass rounded-2xl p-5"
            >
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className="w-4 h-4 text-cyan-400" />
                <h3 className="font-bold">Sample Database</h3>
              </div>
              <p className="text-xs text-gray-400 mb-3">Available tables to query:</p>
              <div className="space-y-2">
                {Object.entries(sampleTables).map(([name, rows]) => (
                  <details key={name} className="rounded-lg bg-black/30 overflow-hidden">
                    <summary className="px-3 py-2 cursor-pointer hover:bg-white/5 transition text-sm">
                      <span className="font-mono text-cyan-400">{name}</span>
                      <span className="text-xs text-gray-500 ml-2">({rows.length} rows)</span>
                    </summary>
                    <div className="px-3 py-2 text-xs text-gray-400 border-t border-white/5">
                      <div className="font-semibold mb-1">Columns:</div>
                      <div className="flex flex-wrap gap-1">
                        {rows[0] && Object.keys(rows[0]).map(c => (
                          <code key={c} className="px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 text-[10px]">{c}</code>
                        ))}
                      </div>
                    </div>
                  </details>
                ))}
              </div>
            </motion.div>

            {/* Examples */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="glass rounded-2xl p-5"
            >
              <h3 className="font-bold mb-3">💡 Try These</h3>
              <div className="space-y-2">
                {examples.map((ex, i) => (
                  <button
                    key={i}
                    onClick={() => setQuery(ex.query)}
                    className="w-full text-left p-3 rounded-lg bg-black/30 hover:bg-cyan-500/10 border border-white/5 hover:border-cyan-500/30 transition text-sm"
                  >
                    <div className="font-semibold text-white mb-1">{ex.name}</div>
                    <code className="text-[10px] text-gray-500 block truncate">{ex.query}</code>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Tips */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass rounded-2xl p-5 border border-yellow-500/20 bg-yellow-500/5"
            >
              <h3 className="font-bold mb-2 flex items-center gap-2">
                <span className="text-xl">⌨️</span> Shortcuts
              </h3>
              <ul className="space-y-1 text-sm text-gray-300">
                <li><kbd className="px-1.5 py-0.5 rounded bg-black/60 text-xs">Ctrl+Enter</kbd> Run query</li>
                <li><kbd className="px-1.5 py-0.5 rounded bg-black/60 text-xs">Tab</kbd> Insert spaces</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
