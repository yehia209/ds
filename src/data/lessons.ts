/**
 * ============================================================
 * Yehia Khalaf SQL Academy - Lesson Content Database
 * Complete curriculum from Zero to Pro
 * ============================================================
 */

export interface Challenge {
  id: string;
  title: string;
  description: string;
  starterCode: string;
  expectedColumns?: string[];
  expectedRows?: number;
  hint: string;
  solution: string;
  xpReward: number;
}

export interface Lesson {
  id: string;
  title: string;
  subtitle: string;
  level: number; // 1-6
  mission: string;
  icon: string;
  duration: string;
  xpReward: number;
  theory: {
    intro: string;
    concepts: { title: string; body: string; code?: string }[];
    keyPoints: string[];
  };
  challenge: Challenge;
  practice: { question: string; answer: string }[];
}

export const lessons: Lesson[] = [
  // ============ LEVEL 1: SQL NOVICE ============
  {
    id: 'L1-01',
    title: 'What is a Database?',
    subtitle: 'Your journey begins here',
    level: 1,
    mission: 'Mission 1: Data Foundations',
    icon: '🗄️',
    duration: '10 min',
    xpReward: 50,
    theory: {
      intro: 'A database is an organized collection of structured data stored electronically. Think of it as a super-powered Excel that can handle millions of rows instantly.',
      concepts: [
        {
          title: '📦 Tables, Rows & Columns',
          body: 'Data is stored in tables (like spreadsheets). Each row is a record, each column is a field.',
          code: `-- Example: Employees Table
-- Columns: EmployeeID, Name, Department, Salary
-- Each row = one employee`,
        },
        {
          title: '🔑 Keys',
          body: 'Primary Key uniquely identifies each row. Foreign Key creates relationships between tables.',
        },
        {
          title: '🏢 SQL Server',
          body: 'Microsoft SQL Server is a Relational Database Management System (RDBMS) that uses T-SQL (Transact-SQL).',
        },
      ],
      keyPoints: [
        'Database = Organized data storage',
        'Tables contain rows (records) and columns (fields)',
        'SQL Server uses T-SQL language',
        'Primary Key = Unique identifier for each row',
      ],
    },
    challenge: {
      id: 'C1-01',
      title: 'First Query — Hello SQL!',
      description: 'Write your first SQL query to view all employees. Use SELECT * to fetch all columns from the Employees table.',
      starterCode: '-- Write your first query below\nSELECT ',
      expectedColumns: ['EmployeeID', 'Name', 'Department', 'Salary'],
      hint: 'Use: SELECT * FROM Employees',
      solution: 'SELECT * FROM Employees',
      xpReward: 30,
    },
    practice: [
      { question: 'What does SQL stand for?', answer: 'Structured Query Language' },
      { question: 'What is a row also called?', answer: 'A record or tuple' },
    ],
  },
  {
    id: 'L1-02',
    title: 'SELECT Statement',
    subtitle: 'Retrieve specific data',
    level: 1,
    mission: 'Mission 1: Data Foundations',
    icon: '🎯',
    duration: '15 min',
    xpReward: 60,
    theory: {
      intro: 'SELECT is the most used SQL command. It lets you pick exactly which columns you want to see.',
      concepts: [
        {
          title: '📝 Basic SELECT Syntax',
          body: 'Specify columns separated by commas, then the table name.',
          code: `SELECT column1, column2
FROM TableName;`,
        },
        {
          title: '🌟 Select All Columns',
          body: 'Use * to select every column.',
          code: `SELECT * FROM Employees;`,
        },
        {
          title: '🏷️ Column Aliases',
          body: 'Rename columns in your results using AS.',
          code: `SELECT Name AS EmployeeName,
       Salary AS MonthlySalary
FROM Employees;`,
        },
      ],
      keyPoints: [
        'SELECT retrieves data from tables',
        'Use * for all columns',
        'Use AS to rename columns',
        'Column order matters in output',
      ],
    },
    challenge: {
      id: 'C1-02',
      title: 'Select Specific Columns',
      description: 'Select only the Name and Department columns from the Employees table.',
      starterCode: 'SELECT ',
      expectedColumns: ['Name', 'Department'],
      hint: 'Use: SELECT Name, Department FROM Employees',
      solution: 'SELECT Name, Department FROM Employees',
      xpReward: 35,
    },
    practice: [
      { question: 'How do you select all columns?', answer: 'SELECT * FROM table' },
      { question: 'What does AS do?', answer: 'Creates an alias (renames a column)' },
    ],
  },
  {
    id: 'L1-03',
    title: 'Filtering with WHERE',
    subtitle: 'Find exactly what you need',
    level: 1,
    mission: 'Mission 2: Data Filtering',
    icon: '🔍',
    duration: '20 min',
    xpReward: 75,
    theory: {
      intro: 'WHERE filters rows based on conditions. Only rows that match your criteria appear in results.',
      concepts: [
        {
          title: '⚖️ Comparison Operators',
          body: '=, !=, <>, <, >, <=, >=',
          code: `SELECT * FROM Employees
WHERE Salary > 70000;`,
        },
        {
          title: '🔗 Logical Operators',
          body: 'AND, OR, NOT combine multiple conditions.',
          code: `SELECT * FROM Employees
WHERE Department = 'IT'
  AND Salary > 70000;`,
        },
        {
          title: '📋 IN & BETWEEN',
          body: 'IN matches any value in a list. BETWEEN matches a range.',
          code: `SELECT * FROM Employees
WHERE Department IN ('IT', 'HR');

SELECT * FROM Employees
WHERE Salary BETWEEN 60000 AND 80000;`,
        },
        {
          title: '🔤 LIKE Pattern Matching',
          body: '% = any characters, _ = one character',
          code: `SELECT * FROM Employees
WHERE Name LIKE 'A%';  -- Starts with A`,
        },
      ],
      keyPoints: [
        'WHERE filters rows before aggregation',
        'Use AND for all conditions, OR for any',
        'IN for lists, BETWEEN for ranges',
        'LIKE for pattern matching',
      ],
    },
    challenge: {
      id: 'C1-03',
      title: 'Filter IT Department',
      description: 'Get all employees from the IT department with salary greater than 70000.',
      starterCode: 'SELECT * FROM Employees\nWHERE ',
      expectedColumns: ['EmployeeID', 'Name'],
      hint: "Use: WHERE Department = 'IT' AND Salary > 70000",
      solution: "SELECT * FROM Employees WHERE Department = 'IT' AND Salary > 70000",
      xpReward: 45,
    },
    practice: [
      { question: 'Does WHERE filter rows or columns?', answer: 'Rows' },
      { question: 'What does % mean in LIKE?', answer: 'Matches any number of characters' },
    ],
  },
  {
    id: 'L1-04',
    title: 'ORDER BY & Sorting',
    subtitle: 'Arrange your data',
    level: 1,
    mission: 'Mission 2: Data Filtering',
    icon: '📊',
    duration: '12 min',
    xpReward: 55,
    theory: {
      intro: 'ORDER BY sorts your results. Default is ASC (ascending), use DESC for descending.',
      concepts: [
        {
          title: '⬆️ Basic Sorting',
          body: 'Sort by one or multiple columns.',
          code: `SELECT * FROM Employees
ORDER BY Salary DESC;`,
        },
        {
          title: '🔀 Multi-Column Sort',
          body: 'Second column used when first has ties.',
          code: `SELECT * FROM Employees
ORDER BY Department ASC, Salary DESC;`,
        },
        {
          title: '🎢 TOP / LIMIT',
          body: 'In SQL Server, use TOP to limit rows.',
          code: `SELECT TOP 5 * FROM Employees
ORDER BY Salary DESC;`,
        },
      ],
      keyPoints: [
        'ORDER BY sorts results',
        'ASC = ascending (default)',
        'DESC = descending',
        'Can sort by multiple columns',
      ],
    },
    challenge: {
      id: 'C1-04',
      title: 'Top 3 Highest Paid',
      description: 'Show the top 3 highest-paid employees, ordered by salary descending.',
      starterCode: 'SELECT * FROM Employees\n',
      expectedColumns: ['EmployeeID', 'Name', 'Salary'],
      hint: 'Use: ORDER BY Salary DESC LIMIT 3 (or TOP 3 in SQL Server)',
      solution: 'SELECT * FROM Employees ORDER BY Salary DESC LIMIT 3',
      xpReward: 40,
    },
    practice: [
      { question: 'Default sort order?', answer: 'ASC (ascending)' },
      { question: 'SQL Server keyword for limiting rows?', answer: 'TOP' },
    ],
  },

  // ============ LEVEL 2: SQL APPRENTICE ============
  {
    id: 'L2-01',
    title: 'Aggregate Functions',
    subtitle: 'COUNT, SUM, AVG, MAX, MIN',
    level: 2,
    mission: 'Mission 3: Data Aggregation',
    icon: '🧮',
    duration: '18 min',
    xpReward: 80,
    theory: {
      intro: 'Aggregate functions perform calculations on multiple rows and return a single value.',
      concepts: [
        {
          title: '🔢 COUNT',
          body: 'Counts rows. COUNT(*) counts all rows, COUNT(col) excludes NULLs.',
          code: `SELECT COUNT(*) AS TotalEmployees
FROM Employees;`,
        },
        {
          title: '➕ SUM & AVG',
          body: 'Sum or average of numeric values.',
          code: `SELECT SUM(Salary) AS TotalPayroll,
       AVG(Salary) AS AvgSalary
FROM Employees;`,
        },
        {
          title: '📈 MAX & MIN',
          body: 'Find highest or lowest value.',
          code: `SELECT MAX(Salary) AS Highest,
       MIN(Salary) AS Lowest
FROM Employees;`,
        },
      ],
      keyPoints: [
        'COUNT, SUM, AVG, MAX, MIN are aggregates',
        'COUNT(*) includes NULLs',
        'Other aggregates ignore NULLs',
        'Returns single value per group',
      ],
    },
    challenge: {
      id: 'C2-01',
      title: 'Company Statistics',
      description: 'Find the total number of employees, average salary, highest salary, and lowest salary.',
      starterCode: 'SELECT ',
      expectedColumns: [],
      hint: 'Use COUNT(*), AVG(Salary), MAX(Salary), MIN(Salary)',
      solution: 'SELECT COUNT(*) AS Total, AVG(Salary) AS AvgSal, MAX(Salary) AS MaxSal, MIN(Salary) AS MinSal FROM Employees',
      xpReward: 55,
    },
    practice: [
      { question: 'Does COUNT(col) count NULLs?', answer: 'No, it excludes NULLs' },
      { question: 'What does AVG return?', answer: 'Average (mean) of numeric values' },
    ],
  },
  {
    id: 'L2-02',
    title: 'GROUP BY & HAVING',
    subtitle: 'Group and filter groups',
    level: 2,
    mission: 'Mission 3: Data Aggregation',
    icon: '📁',
    duration: '25 min',
    xpReward: 95,
    theory: {
      intro: 'GROUP BY groups rows with same values. HAVING filters those groups (like WHERE for aggregates).',
      concepts: [
        {
          title: '🎯 GROUP BY Basics',
          body: 'Group rows and calculate aggregates per group.',
          code: `SELECT Department, COUNT(*) AS Total
FROM Employees
GROUP BY Department;`,
        },
        {
          title: '🚫 HAVING vs WHERE',
          body: 'WHERE filters rows, HAVING filters groups.',
          code: `SELECT Department, AVG(Salary) AS AvgSal
FROM Employees
GROUP BY Department
HAVING AVG(Salary) > 70000;`,
        },
        {
          title: '⚡ Execution Order',
          body: 'FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY',
        },
      ],
      keyPoints: [
        'GROUP BY creates groups of rows',
        'HAVING filters groups after aggregation',
        'WHERE filters rows before aggregation',
        'Non-aggregated SELECT columns must be in GROUP BY',
      ],
    },
    challenge: {
      id: 'C2-02',
      title: 'Department Summary',
      description: 'Show each department, the number of employees, and average salary — only for departments with average salary above 65000.',
      starterCode: 'SELECT Department, ',
      expectedColumns: ['Department'],
      hint: 'GROUP BY Department, use HAVING AVG(Salary) > 65000',
      solution: 'SELECT Department, COUNT(*) AS Employees, AVG(Salary) AS AvgSal FROM Employees GROUP BY Department HAVING AVG(Salary) > 65000',
      xpReward: 65,
    },
    practice: [
      { question: 'Which filters first: WHERE or HAVING?', answer: 'WHERE filters rows first, then HAVING filters groups' },
      { question: 'Must non-aggregated columns be in GROUP BY?', answer: 'Yes' },
    ],
  },
  {
    id: 'L2-03',
    title: 'JOINS — Combining Tables',
    subtitle: 'The heart of relational SQL',
    level: 2,
    mission: 'Mission 4: Relationships',
    icon: '🔗',
    duration: '30 min',
    xpReward: 120,
    theory: {
      intro: 'JOINs combine rows from two or more tables based on related columns. Master JOINs to master SQL.',
      concepts: [
        {
          title: '⭕ INNER JOIN',
          body: 'Returns only matching rows from both tables.',
          code: `SELECT e.Name, d.DeptName
FROM Employees e
INNER JOIN Departments d
  ON e.Department = d.DeptID;`,
        },
        {
          title: '⬅️ LEFT JOIN',
          body: 'All rows from left table + matching from right.',
          code: `SELECT e.Name, d.DeptName
FROM Employees e
LEFT JOIN Departments d
  ON e.Department = d.DeptID;`,
        },
        {
          title: '➡️ RIGHT JOIN',
          body: 'All rows from right table + matching from left.',
        },
        {
          title: '🔄 FULL OUTER JOIN',
          body: 'All rows from both tables (matches + non-matches).',
        },
      ],
      keyPoints: [
        'INNER JOIN = only matches',
        'LEFT JOIN = all left + matches',
        'RIGHT JOIN = all right + matches',
        'FULL JOIN = all from both',
      ],
    },
    challenge: {
      id: 'C2-03',
      title: 'Employee with Department',
      description: 'Show employee Name and their Department name (DeptName) by joining Employees and Departments.',
      starterCode: 'SELECT e.Name, d.DeptName\nFROM ',
      expectedColumns: ['Name', 'DeptName'],
      hint: 'JOIN Employees e with Departments d ON e.Department = d.DeptID',
      solution: 'SELECT e.Name, d.DeptName FROM Employees e INNER JOIN Departments d ON e.Department = d.DeptID',
      xpReward: 80,
    },
    practice: [
      { question: 'Which JOIN returns only matching rows?', answer: 'INNER JOIN' },
      { question: 'What does LEFT JOIN include?', answer: 'All left table rows + matches from right' },
    ],
  },

  // ============ LEVEL 3: SQL WARRIOR ============
  {
    id: 'L3-01',
    title: 'Subqueries',
    subtitle: 'Queries within queries',
    level: 3,
    mission: 'Mission 5: Advanced Queries',
    icon: '🧩',
    duration: '25 min',
    xpReward: 110,
    theory: {
      intro: 'A subquery is a query nested inside another query. Powerful for complex filtering.',
      concepts: [
        {
          title: '🎯 Scalar Subquery',
          body: 'Returns single value.',
          code: `SELECT * FROM Employees
WHERE Salary > (
  SELECT AVG(Salary) FROM Employees
);`,
        },
        {
          title: '📋 IN Subquery',
          body: 'Check if value exists in subquery result.',
          code: `SELECT * FROM Employees
WHERE Department IN (
  SELECT DeptID FROM Departments
  WHERE Location = 'Cairo'
);`,
        },
        {
          title: '💎 Correlated Subquery',
          body: 'References columns from outer query.',
          code: `SELECT e1.Name, e1.Salary
FROM Employees e1
WHERE e1.Salary > (
  SELECT AVG(Salary) FROM Employees e2
  WHERE e2.Department = e1.Department
);`,
        },
      ],
      keyPoints: [
        'Subquery = query inside another query',
        'Scalar returns one value',
        'Correlated references outer query',
        'Can use in SELECT, FROM, WHERE',
      ],
    },
    challenge: {
      id: 'C3-01',
      title: 'Above Average Earners',
      description: 'Find all employees who earn more than the company average salary.',
      starterCode: 'SELECT * FROM Employees\nWHERE ',
      expectedColumns: ['EmployeeID', 'Name', 'Salary'],
      hint: 'WHERE Salary > (SELECT AVG(Salary) FROM Employees)',
      solution: 'SELECT * FROM Employees WHERE Salary > (SELECT AVG(Salary) FROM Employees)',
      xpReward: 75,
    },
    practice: [
      { question: 'What is a scalar subquery?', answer: 'Returns a single value' },
      { question: 'What is a correlated subquery?', answer: 'References columns from the outer query' },
    ],
  },
  {
    id: 'L3-02',
    title: 'Views',
    subtitle: 'Virtual tables for reuse',
    level: 3,
    mission: 'Mission 5: Advanced Queries',
    icon: '👁️',
    duration: '15 min',
    xpReward: 70,
    theory: {
      intro: 'A View is a saved query that acts like a virtual table. Simplifies complex queries.',
      concepts: [
        {
          title: '📌 Create a View',
          body: 'Store a query with a name.',
          code: `CREATE VIEW HighEarners AS
SELECT Name, Salary, Department
FROM Employees
WHERE Salary > 75000;`,
        },
        {
          title: '🔎 Use the View',
          body: 'Query the view like a table.',
          code: `SELECT * FROM HighEarners;`,
        },
        {
          title: '🗑️ Drop a View',
          body: 'Remove the view (not the data).',
          code: `DROP VIEW HighEarners;`,
        },
      ],
      keyPoints: [
        'Views = saved queries',
        'Simplify complex queries',
        'Do not store data (virtual)',
        'Good for security (hide columns)',
      ],
    },
    challenge: {
      id: 'C3-02',
      title: 'Create a View',
      description: 'Write the SQL to create a view called "ITStaff" showing Name and Salary of IT department employees.',
      starterCode: 'CREATE VIEW ',
      expectedColumns: [],
      hint: "CREATE VIEW ITStaff AS SELECT Name, Salary FROM Employees WHERE Department = 'IT'",
      solution: "CREATE VIEW ITStaff AS SELECT Name, Salary FROM Employees WHERE Department = 'IT'",
      xpReward: 50,
    },
    practice: [
      { question: 'Do views store data?', answer: 'No, they are virtual (stored queries)' },
      { question: 'Command to remove a view?', answer: 'DROP VIEW view_name' },
    ],
  },

  // ============ LEVEL 4: SQL KNIGHT ============
  {
    id: 'L4-01',
    title: 'Stored Procedures',
    subtitle: 'Reusable SQL code blocks',
    level: 4,
    mission: 'Mission 6: SQL Programming',
    icon: '📜',
    duration: '30 min',
    xpReward: 130,
    theory: {
      intro: 'Stored Procedures are precompiled SQL code blocks with parameters. They improve performance and security.',
      concepts: [
        {
          title: '🔨 Create Procedure',
          body: 'Define reusable logic.',
          code: `CREATE PROCEDURE GetEmployeeByID
  @EmpID INT
AS
BEGIN
  SELECT * FROM Employees
  WHERE EmployeeID = @EmpID;
END;`,
        },
        {
          title: '▶️ Execute Procedure',
          body: 'Call with parameters.',
          code: `EXEC GetEmployeeByID @EmpID = 5;`,
        },
        {
          title: '✅ Benefits',
          body: 'Performance (compiled once), Security (control access), Reusability, Reduced network traffic.',
        },
      ],
      keyPoints: [
        'Precompiled SQL code',
        'Accept parameters',
        'Better performance than ad-hoc queries',
        'EXEC to run',
      ],
    },
    challenge: {
      id: 'C4-01',
      title: 'Write a Procedure',
      description: 'Write the CREATE PROCEDURE statement for "GetByDept" that takes @DeptName parameter and returns employees of that department.',
      starterCode: 'CREATE PROCEDURE GetByDept\n',
      expectedColumns: [],
      hint: 'CREATE PROCEDURE GetByDept @Dept VARCHAR(50) AS BEGIN SELECT * FROM Employees WHERE Department = @Dept; END',
      solution: 'CREATE PROCEDURE GetByDept @Dept VARCHAR(50) AS BEGIN SELECT * FROM Employees WHERE Department = @Dept END',
      xpReward: 90,
    },
    practice: [
      { question: 'Command to run a procedure?', answer: 'EXEC procedure_name' },
      { question: 'Benefits of stored procedures?', answer: 'Performance, security, reusability' },
    ],
  },
  {
    id: 'L4-02',
    title: 'User-Defined Functions',
    subtitle: 'Calculate and return values',
    level: 4,
    mission: 'Mission 6: SQL Programming',
    icon: '⚙️',
    duration: '25 min',
    xpReward: 115,
    theory: {
      intro: 'Functions return a value and can be used inside SELECT statements. Different from procedures!',
      concepts: [
        {
          title: '🎯 Scalar Function',
          body: 'Returns a single value.',
          code: `CREATE FUNCTION GetBonus(@Salary INT)
RETURNS INT
AS
BEGIN
  RETURN @Salary * 0.10;
END;`,
        },
        {
          title: '📊 Table-Valued Function',
          body: 'Returns a table.',
          code: `SELECT dbo.GetBonus(50000);`,
        },
        {
          title: '🆚 Function vs Procedure',
          body: 'Function must return value, can be used in SELECT. Procedure may not return, called with EXEC.',
        },
      ],
      keyPoints: [
        'Functions must return a value',
        'Can be used in SELECT',
        'Procedures use EXEC',
        'Functions: no side effects',
      ],
    },
    challenge: {
      id: 'C4-02',
      title: 'Function vs Procedure',
      description: 'Name 3 differences between a Function and a Stored Procedure.',
      starterCode: '-- Write your answer in comments\n-- 1. \n-- 2. \n-- 3. ',
      expectedColumns: [],
      hint: 'Think about: return value, where can be called, side effects',
      solution: '1. Functions must return a value, procedures may not. 2. Functions can be used in SELECT, procedures use EXEC. 3. Functions cannot modify data (no INSERT/UPDATE/DELETE), procedures can.',
      xpReward: 70,
    },
    practice: [
      { question: 'Must a function return a value?', answer: 'Yes' },
      { question: 'Can you use a function inside SELECT?', answer: 'Yes' },
    ],
  },

  // ============ LEVEL 5: SQL MASTER ============
  {
    id: 'L5-01',
    title: 'Triggers',
    subtitle: 'Automatic event handlers',
    level: 5,
    mission: 'Mission 7: Automation',
    icon: '⚡',
    duration: '20 min',
    xpReward: 120,
    theory: {
      intro: 'Triggers fire automatically when an event occurs (INSERT, UPDATE, DELETE). Used for auditing and enforcing rules.',
      concepts: [
        {
          title: '🔥 Create Trigger',
          body: 'Fire on data change.',
          code: `CREATE TRIGGER trg_EmployeeInsert
ON Employees
AFTER INSERT
AS
BEGIN
  PRINT 'New employee added!';
END;`,
        },
        {
          title: '📝 Types',
          body: 'AFTER (runs after action), INSTEAD OF (replaces action).',
        },
        {
          title: '🎯 Use Cases',
          body: 'Audit logs, auto-updating related tables, enforcing business rules, data validation.',
        },
      ],
      keyPoints: [
        'Fire automatically on events',
        'AFTER or INSTEAD OF',
        'Great for auditing',
        'Be careful with recursive triggers',
      ],
    },
    challenge: {
      id: 'C5-01',
      title: 'Trigger Concepts',
      description: 'What are the two types of triggers? When would you use each?',
      starterCode: '-- AFTER trigger: \n-- INSTEAD OF trigger: ',
      expectedColumns: [],
      hint: 'AFTER = runs after action. INSTEAD OF = replaces the action.',
      solution: 'AFTER triggers run after INSERT/UPDATE/DELETE completes. INSTEAD OF triggers replace the action entirely — often used on views to allow modifications.',
      xpReward: 60,
    },
    practice: [
      { question: 'Do triggers fire automatically?', answer: 'Yes, on defined events' },
      { question: 'Name two trigger types.', answer: 'AFTER and INSTEAD OF' },
    ],
  },
  {
    id: 'L5-02',
    title: 'Indexes & Performance',
    subtitle: 'Speed up your queries',
    level: 5,
    mission: 'Mission 7: Automation',
    icon: '🚀',
    duration: '25 min',
    xpReward: 135,
    theory: {
      intro: 'Indexes are like a book\'s index — they help SQL Server find data faster without scanning entire tables.',
      concepts: [
        {
          title: '📇 Clustered Index',
          body: 'Physically sorts the table. Only ONE per table. Usually on Primary Key.',
          code: `CREATE CLUSTERED INDEX IX_Emp_ID
ON Employees(EmployeeID);`,
        },
        {
          title: '🔖 Non-Clustered Index',
          body: 'Separate structure pointing to data. Multiple allowed per table.',
          code: `CREATE INDEX IX_Emp_Name
ON Employees(Name);`,
        },
        {
          title: '⚡ Performance Tips',
          body: 'Index columns used in WHERE, JOIN, ORDER BY. Avoid too many indexes (slows writes).',
        },
      ],
      keyPoints: [
        'Clustered = physical sort (1 per table)',
        'Non-clustered = pointer structure (many)',
        'Speed up SELECT, slow down INSERT/UPDATE',
        'Index frequently queried columns',
      ],
    },
    challenge: {
      id: 'C5-02',
      title: 'Clustered vs Non-Clustered',
      description: 'Explain the key differences between Clustered and Non-Clustered indexes.',
      starterCode: '-- Your explanation:\n',
      expectedColumns: [],
      hint: 'Think about: physical storage, how many allowed, typical use',
      solution: 'Clustered index physically sorts table data (only 1 per table, usually on PK). Non-clustered is a separate structure with pointers to data rows (multiple allowed, good for search columns).',
      xpReward: 75,
    },
    practice: [
      { question: 'How many clustered indexes per table?', answer: 'Only one' },
      { question: 'Do indexes slow down writes?', answer: 'Yes, INSERT/UPDATE/DELETE become slower' },
    ],
  },

  // ============ LEVEL 6: SQL LEGEND ============
  {
    id: 'L6-01',
    title: 'Advanced SQL: Window Functions',
    subtitle: 'Ranking and analytics',
    level: 6,
    mission: 'Mission 8: Pro Level',
    icon: '🏆',
    duration: '30 min',
    xpReward: 150,
    theory: {
      intro: 'Window functions perform calculations across a set of rows related to the current row — without collapsing them.',
      concepts: [
        {
          title: '🏅 ROW_NUMBER, RANK, DENSE_RANK',
          body: 'Rank rows within partitions.',
          code: `SELECT Name, Salary,
  ROW_NUMBER() OVER (ORDER BY Salary DESC) AS RowNum,
  RANK() OVER (ORDER BY Salary DESC) AS Rank
FROM Employees;`,
        },
        {
          title: '📊 PARTITION BY',
          body: 'Split data into groups for window functions.',
          code: `SELECT Name, Department, Salary,
  RANK() OVER (PARTITION BY Department ORDER BY Salary DESC) AS DeptRank
FROM Employees;`,
        },
        {
          title: '📈 Running Totals',
          body: 'SUM OVER for cumulative totals.',
          code: `SELECT OrderDate, Price,
  SUM(Price) OVER (ORDER BY OrderDate) AS RunningTotal
FROM Orders;`,
        },
      ],
      keyPoints: [
        'Window functions don\'t collapse rows',
        'OVER clause defines the window',
        'PARTITION BY = groups',
        'Essential for analytics interviews',
      ],
    },
    challenge: {
      id: 'C6-01',
      title: 'Rank Employees by Salary',
      description: 'Rank employees by salary in descending order using RANK(). Show Name, Salary, and Rank.',
      starterCode: 'SELECT Name, Salary,\n  ',
      expectedColumns: ['Name', 'Salary'],
      hint: 'Use: RANK() OVER (ORDER BY Salary DESC) AS Rank',
      solution: 'SELECT Name, Salary, RANK() OVER (ORDER BY Salary DESC) AS Rank FROM Employees',
      xpReward: 100,
    },
    practice: [
      { question: 'Difference between RANK and DENSE_RANK?', answer: 'RANK skips numbers on ties, DENSE_RANK doesn\'t' },
      { question: 'What does PARTITION BY do?', answer: 'Divides rows into groups for the window function' },
    ],
  },
  {
    id: 'L6-02',
    title: 'Real-World Project',
    subtitle: 'Apply everything you learned',
    level: 6,
    mission: 'Mission 8: Pro Level',
    icon: '🎓',
    duration: '45 min',
    xpReward: 200,
    theory: {
      intro: 'Congratulations! You\'ve reached the final lesson. Time to combine everything into a real-world analysis.',
      concepts: [
        {
          title: '🎯 The Challenge',
          body: 'Analyze the company database to find insights: top departments, highest earners per dept, budget analysis.',
        },
        {
          title: '🔥 Pro Tips',
          body: 'Break problems into parts. Test each part. Use CTEs or subqueries. Format results clearly.',
        },
        {
          title: '🏆 You Are Now Ready',
          body: 'For: SQL interviews, real projects, data analysis, database design, and more!',
        },
      ],
      keyPoints: [
        'Real problems combine multiple concepts',
        'Test queries incrementally',
        'Format results for humans',
        'Practice makes perfect!',
      ],
    },
    challenge: {
      id: 'C6-02',
      title: 'Final Boss: Company Analysis',
      description: 'Find the department with the highest total payroll (sum of all salaries). Show department and total.',
      starterCode: '-- Your final challenge\nSELECT ',
      expectedColumns: ['Department'],
      hint: 'GROUP BY Department, ORDER BY SUM(Salary) DESC, LIMIT 1',
      solution: 'SELECT Department, SUM(Salary) AS TotalPayroll FROM Employees GROUP BY Department ORDER BY TotalPayroll DESC LIMIT 1',
      xpReward: 150,
    },
    practice: [
      { question: 'Best approach for complex queries?', answer: 'Break into smaller parts, test each one' },
      { question: 'What makes a great SQL developer?', answer: 'Practice, understanding business logic, performance awareness' },
    ],
  },
];

export const getLessonsByLevel = (level: number) => lessons.filter(l => l.level === level);
export const getLessonById = (id: string) => lessons.find(l => l.id === id);

export const levelInfo = [
  { level: 1, name: 'SQL Novice', color: 'from-green-400 to-emerald-500', icon: '🌱' },
  { level: 2, name: 'SQL Apprentice', color: 'from-blue-400 to-cyan-500', icon: '⚔️' },
  { level: 3, name: 'SQL Warrior', color: 'from-purple-400 to-pink-500', icon: '🛡️' },
  { level: 4, name: 'SQL Knight', color: 'from-yellow-400 to-orange-500', icon: '🏰' },
  { level: 5, name: 'SQL Master', color: 'from-red-400 to-pink-500', icon: '👑' },
  { level: 6, name: 'SQL Legend', color: 'from-cyan-400 via-purple-500 to-pink-500', icon: '🏆' },
];
