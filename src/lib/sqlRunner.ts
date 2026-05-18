/**
 * ============================================================
 * SQL Runner using AlaSQL (in-browser SQL engine)
 * Provides real SQL execution with helpful error messages
 * ============================================================
 */

import alasql from 'alasql';

// Sample database tables for the playground
export const sampleTables = {
  Employees: [
    { EmployeeID: 1, Name: 'Ahmed Hassan', Department: 'IT', Salary: 85000, HireDate: '2020-03-15', ManagerID: null },
    { EmployeeID: 2, Name: 'Sara Mohamed', Department: 'IT', Salary: 75000, HireDate: '2021-06-01', ManagerID: 1 },
    { EmployeeID: 3, Name: 'Mohamed Ali', Department: 'HR', Salary: 65000, HireDate: '2019-11-20', ManagerID: 1 },
    { EmployeeID: 4, Name: 'Fatma Ibrahim', Department: 'Finance', Salary: 90000, HireDate: '2018-05-10', ManagerID: null },
    { EmployeeID: 5, Name: 'Omar Khaled', Department: 'Finance', Salary: 72000, HireDate: '2022-01-05', ManagerID: 4 },
    { EmployeeID: 6, Name: 'Nour Adel', Department: 'IT', Salary: 68000, HireDate: '2022-09-12', ManagerID: 1 },
    { EmployeeID: 7, Name: 'Youssef Samir', Department: 'Sales', Salary: 60000, HireDate: '2023-02-28', ManagerID: 9 },
    { EmployeeID: 8, Name: 'Layla Mahmoud', Department: 'Sales', Salary: 62000, HireDate: '2023-04-15', ManagerID: 9 },
    { EmployeeID: 9, Name: 'Kareem Tarek', Department: 'Sales', Salary: 78000, HireDate: '2020-07-01', ManagerID: 1 },
    { EmployeeID: 10, Name: 'Hana Mostafa', Department: 'HR', Salary: 58000, HireDate: '2024-01-10', ManagerID: 3 },
  ],
  Departments: [
    { DeptID: 'IT', DeptName: 'Information Technology', Location: 'Cairo' },
    { DeptID: 'HR', DeptName: 'Human Resources', Location: 'Alexandria' },
    { DeptID: 'Finance', DeptName: 'Finance & Accounting', Location: 'Cairo' },
    { DeptID: 'Sales', DeptName: 'Sales & Marketing', Location: 'Giza' },
    { DeptID: 'Marketing', DeptName: 'Digital Marketing', Location: 'Cairo' },
  ],
  Projects: [
    { ProjectID: 101, ProjectName: 'Website Redesign', Budget: 50000, Status: 'Active', LeadID: 2 },
    { ProjectID: 102, ProjectName: 'Mobile App', Budget: 120000, Status: 'Active', LeadID: 1 },
    { ProjectID: 103, ProjectName: 'Data Migration', Budget: 75000, Status: 'Completed', LeadID: 6 },
    { ProjectID: 104, ProjectName: 'CRM System', Budget: 200000, Status: 'Planning', LeadID: 4 },
  ],
  Orders: [
    { OrderID: 1001, CustomerID: 'C001', Product: 'Laptop', Quantity: 2, Price: 1200, OrderDate: '2025-01-15' },
    { OrderID: 1002, CustomerID: 'C002', Product: 'Mouse', Quantity: 10, Price: 25, OrderDate: '2025-01-20' },
    { OrderID: 1003, CustomerID: 'C001', Product: 'Keyboard', Quantity: 5, Price: 75, OrderDate: '2025-02-05' },
    { OrderID: 1004, CustomerID: 'C003', Product: 'Monitor', Quantity: 3, Price: 350, OrderDate: '2025-02-10' },
    { OrderID: 1005, CustomerID: 'C002', Product: 'Laptop', Quantity: 1, Price: 1200, OrderDate: '2025-02-15' },
  ],
};

// Initialize sample tables
export function initSampleDB() {
  try {
    Object.entries(sampleTables).forEach(([tableName, rows]) => {
      alasql(`DROP TABLE IF EXISTS ${tableName}`);
      if (rows.length > 0) {
        const cols = Object.keys(rows[0]).map(c => `${c} STRING`).join(', ');
        alasql(`CREATE TABLE ${tableName} (${cols})`);
        rows.forEach(row => {
          const values = Object.values(row).map(v =>
            typeof v === 'string' ? `'${v.replace(/'/g, "''")}'` : v === null ? 'NULL' : v
          ).join(', ');
          alasql(`INSERT INTO ${tableName} VALUES (${values})`);
        });
      }
    });
  } catch (e) {
    console.error('DB init error:', e);
  }
}

export interface SQLResult {
  success: boolean;
  data?: any[];
  error?: string;
  hint?: string;
  suggestion?: string;
  executionTime?: number;
  rowsAffected?: number;
}

// Analyze error and provide helpful hint
function analyzeError(errorMsg: string, query: string): { hint: string; suggestion?: string } {
  const lowerErr = errorMsg.toLowerCase();
  const upperQuery = query.toUpperCase();

  if (lowerErr.includes('syntax') || lowerErr.includes('unexpected')) {
    if (!upperQuery.includes('FROM') && (upperQuery.includes('SELECT') && upperQuery.includes('*'))) {
      return {
        hint: 'You selected columns but forgot to specify the table with FROM.',
        suggestion: 'Add: FROM TableName',
      };
    }
    return {
      hint: 'Check your SQL syntax. Common issues: missing commas, unmatched quotes, or typos in keywords.',
      suggestion: 'Verify spelling of: SELECT, FROM, WHERE, GROUP BY, ORDER BY',
    };
  }
  if (lowerErr.includes('does not exist') || lowerErr.includes('not found') || lowerErr.includes('unknown')) {
    const available = Object.keys(sampleTables).join(', ');
    return {
      hint: 'The table or column does not exist.',
      suggestion: `Available tables: ${available}`,
    };
  }
  if (lowerErr.includes('ambiguous')) {
    return {
      hint: 'Column name is ambiguous. Multiple tables have this column.',
      suggestion: 'Prefix the column with table name or alias: e.g., e.EmployeeID',
    };
  }
  if (lowerErr.includes('aggregate') || lowerErr.includes('group by')) {
    return {
      hint: 'When using aggregate functions (SUM, COUNT, AVG), non-aggregated columns must be in GROUP BY.',
      suggestion: 'Add a GROUP BY clause with all non-aggregated columns.',
    };
  }
  return {
    hint: 'Check your query structure. SQL order is: SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY',
  };
}

export function runSQL(query: string): SQLResult {
  const start = performance.now();
  try {
    // Ensure tables exist
    initSampleDB();

    const trimmed = query.trim();
    if (!trimmed) {
      return { success: false, error: 'Empty query', hint: 'Please write a SQL query to execute.' };
    }

    // Remove trailing semicolon for AlaSQL compatibility
    const cleanQuery = trimmed.replace(/;$/, '');

    const result = alasql(cleanQuery);
    const executionTime = Math.round(performance.now() - start);

    // Handle different result types
    if (Array.isArray(result)) {
      return { success: true, data: result, executionTime };
    }
    if (typeof result === 'number') {
      return { success: true, data: [{ 'Rows Affected': result }], executionTime, rowsAffected: result };
    }
    if (typeof result === 'boolean') {
      return { success: true, data: [{ Result: result ? 'Success' : 'No changes' }], executionTime };
    }
    return { success: true, data: [{ Result: 'Query executed' }], executionTime };
  } catch (err: any) {
    const errorMsg = err.message || String(err);
    const { hint, suggestion } = analyzeError(errorMsg, query);
    return { success: false, error: errorMsg, hint, suggestion };
  }
}

// Simple SQL syntax highlighter
export function highlightSQL(sql: string): string {
  const keywords = ['SELECT', 'FROM', 'WHERE', 'GROUP BY', 'ORDER BY', 'HAVING', 'JOIN', 'LEFT JOIN',
    'RIGHT JOIN', 'INNER JOIN', 'FULL JOIN', 'ON', 'INSERT', 'UPDATE', 'DELETE', 'CREATE', 'DROP',
    'ALTER', 'TABLE', 'INTO', 'VALUES', 'SET', 'AND', 'OR', 'NOT', 'IN', 'LIKE', 'BETWEEN', 'IS',
    'NULL', 'AS', 'DISTINCT', 'TOP', 'LIMIT', 'ASC', 'DESC', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END',
    'UNION', 'UNION ALL', 'EXISTS', 'ANY', 'ALL', 'COUNT', 'SUM', 'AVG', 'MAX', 'MIN', 'PRIMARY KEY',
    'FOREIGN KEY', 'REFERENCES', 'INDEX', 'VIEW', 'PROCEDURE', 'FUNCTION', 'TRIGGER', 'BEGIN', 'END'];

  let highlighted = sql
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Comments
  highlighted = highlighted.replace(/(--[^\n]*)/g, '<span class="sql-comment">$1</span>');

  // Strings
  highlighted = highlighted.replace(/('[^']*')/g, '<span class="sql-string">$1</span>');

  // Numbers
  highlighted = highlighted.replace(/\b(\d+)\b/g, '<span class="sql-number">$1</span>');

  // Keywords (case insensitive)
  keywords.sort((a, b) => b.length - a.length);
  keywords.forEach(kw => {
    const regex = new RegExp(`\\b(${kw})\\b`, 'gi');
    highlighted = highlighted.replace(regex, '<span class="sql-keyword">$1</span>');
  });

  return highlighted;
}
