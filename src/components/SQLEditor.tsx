/**
 * ============================================================
 * SQL Editor - Interactive Code Playground
 * Features: Syntax highlighting, execution, results display
 * ============================================================
 */

import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { Play, Copy, Lightbulb, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import { runSQL, highlightSQL, sampleTables } from '../lib/sqlRunner';

interface SQLEditorProps {
  initialQuery?: string;
  expectedSolution?: string;
  expectedColumns?: string[];
  onCorrect?: () => void;
  hint?: string;
  readOnly?: boolean;
  maxHeight?: string;
}

export default function SQLEditor({
  initialQuery = '',
  expectedSolution,
  expectedColumns,
  onCorrect,
  hint,
  readOnly = false,
  maxHeight = '300px',
}: SQLEditorProps) {
  const [query, setQuery] = useState(initialQuery);
  const [result, setResult] = useState<any>(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const preRef = useRef<HTMLPreElement>(null);

  // Sync scroll between textarea and highlight overlay
  useEffect(() => {
    if (preRef.current && textareaRef.current) {
      preRef.current.scrollTop = textareaRef.current.scrollTop;
      preRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  }, [query]);

  const handleExecute = () => {
    const res = runSQL(query);
    setResult(res);

    // Check if solution matches
    if (res.success && expectedSolution && onCorrect) {
      const normalize = (s: string) => s.replace(/\s+/g, ' ').trim().toLowerCase().replace(/;$/, '');
      const userQuery = normalize(query);
      const solution = normalize(expectedSolution);

      // Loose check: if columns match, consider correct
      if (userQuery === solution) {
        onCorrect();
      } else if (res.data && expectedColumns && expectedColumns.length > 0 && res.data.length > 0 && res.data[0]) {
        const hasAllColumns = expectedColumns.every(col =>
          Object.keys(res.data![0]).some(k =>
            k.toLowerCase() === col.toLowerCase()
          )
        );
        if (hasAllColumns) {
          onCorrect();
        }
      }
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(query);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setQuery(initialQuery);
    setResult(null);
    setShowHint(false);
    setShowSolution(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    // Ctrl/Cmd + Enter to execute
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleExecute();
    }
    // Tab inserts spaces
    if (e.key === 'Tab') {
      e.preventDefault();
      const textarea = e.currentTarget;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const newQuery = query.substring(0, start) + '  ' + query.substring(end);
      setQuery(newQuery);
      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + 2;
      }, 0);
    }
  };

  const loadSampleTable = (tableName: string) => {
    setQuery(`SELECT * FROM ${tableName};`);
  };

  return (
    <div className="space-y-3">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleExecute}
          disabled={readOnly}
          className="flex items-center gap-2 px-4 py-2 rounded-lg btn-primary text-white font-semibold text-sm disabled:opacity-50"
        >
          <Play className="w-4 h-4 fill-current" />
          Run Query
        </motion.button>

        <span className="text-xs text-gray-500 hidden sm:inline">Ctrl+Enter to run</span>

        <div className="flex-1" />

        <button
          onClick={handleCopy}
          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition"
          title="Copy"
        >
          <Copy className="w-4 h-4" />
          {copied && <span className="text-xs ml-1 text-green-400">✓</span>}
        </button>
        <button
          onClick={handleReset}
          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition"
          title="Reset"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Sample Tables */}
      {!readOnly && (
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-xs text-gray-500">Try:</span>
          {Object.keys(sampleTables).map(t => (
            <button
              key={t}
              onClick={() => loadSampleTable(t)}
              className="text-xs px-2 py-1 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/20 transition"
            >
              {t}
            </button>
          ))}
        </div>
      )}

      {/* Editor */}
      <div className="relative code-block" style={{ maxHeight }}>
        <pre
          ref={preRef}
          aria-hidden="true"
          className="absolute inset-0 p-4 text-sm leading-relaxed pointer-events-none overflow-auto whitespace-pre-wrap break-words"
          dangerouslySetInnerHTML={{ __html: highlightSQL(query) + '\n' }}
        />
        <textarea
          ref={textareaRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          readOnly={readOnly}
          spellCheck={false}
          className="relative w-full h-full min-h-[180px] p-4 text-sm leading-relaxed bg-transparent text-transparent caret-cyan-400 font-mono resize-none focus:outline-none whitespace-pre-wrap break-words"
          placeholder="-- Write your SQL query here...&#10;SELECT * FROM Employees;"
        />
      </div>

      {/* Hints */}
      {hint && !readOnly && (
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setShowHint(!showHint)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-sm hover:bg-yellow-500/20 transition"
          >
            <Lightbulb className="w-4 h-4" />
            {showHint ? 'Hide Hint' : 'Show Hint'}
          </button>
          {expectedSolution && (
            <button
              onClick={() => setShowSolution(!showSolution)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-400 text-sm hover:bg-purple-500/20 transition"
            >
              {showSolution ? 'Hide' : 'Show'} Solution
            </button>
          )}
        </div>
      )}

      {showHint && hint && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-sm text-yellow-200"
        >
          💡 <strong>Hint:</strong> {hint}
        </motion.div>
      )}

      {showSolution && expectedSolution && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/30 text-sm"
        >
          <div className="text-purple-200 mb-2 font-semibold">✅ Solution:</div>
          <code className="block p-2 rounded bg-black/40 text-green-300 text-xs font-mono whitespace-pre-wrap">
            {expectedSolution}
          </code>
        </motion.div>
      )}

      {/* Results */}
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-lg border ${result.success ? 'bg-green-500/5 border-green-500/30' : 'bg-red-500/5 border-red-500/30'} overflow-hidden`}
        >
          <div className={`flex items-center gap-2 px-4 py-2 border-b ${result.success ? 'border-green-500/30 bg-green-500/10' : 'border-red-500/30 bg-red-500/10'}`}>
            {result.success ? (
              <>
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span className="text-sm font-semibold text-green-300">
                  Success • {result.data?.length || 0} rows
                  {result.executionTime && ` • ${result.executionTime}ms`}
                </span>
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 text-red-400" />
                <span className="text-sm font-semibold text-red-300">Error</span>
              </>
            )}
          </div>

          {result.success && result.data && (
            <div className="overflow-x-auto max-h-[400px] overflow-y-auto">
              <table className="w-full text-sm">
                <thead className="bg-black/40 sticky top-0">
                  <tr>
                    {Object.keys(result.data[0] || {}).map(col => (
                      <th key={col} className="text-left px-3 py-2 text-xs font-semibold text-cyan-400 border-b border-white/10">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.data.map((row: any, i: number) => (
                    <tr key={i} className="hover:bg-white/5 transition">
                      {Object.values(row).map((val: any, j: number) => (
                        <td key={j} className="px-3 py-2 text-gray-300 border-b border-white/5 whitespace-nowrap">
                          {val === null ? <span className="text-gray-500 italic">NULL</span> : String(val)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {!result.success && (
            <div className="p-4 space-y-2">
              <div className="text-sm text-red-300">{result.error}</div>
              {result.hint && (
                <div className="mt-3 p-3 rounded bg-yellow-500/10 border border-yellow-500/20 text-sm text-yellow-200">
                  💡 <strong>Hint:</strong> {result.hint}
                </div>
              )}
              {result.suggestion && (
                <div className="mt-2 p-3 rounded bg-cyan-500/10 border border-cyan-500/20 text-sm text-cyan-200">
                  ✨ <strong>Try:</strong> {result.suggestion}
                </div>
              )}
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
