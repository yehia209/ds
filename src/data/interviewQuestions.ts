/**
 * ============================================================
 * Top SQL Interview Questions
 * Beginner → Intermediate → Advanced
 * Curated by Yehia Khalaf
 * ============================================================
 */

export interface InterviewQuestion {
  id: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  question: string;
  simpleAnswer: string;
  professionalAnswer: string;
  example: string;
  sqlCode?: string;
  tips: string[];
}

export const interviewQuestions: InterviewQuestion[] = [
  // ========= BEGINNER =========
  {
    id: 'iq-b1',
    level: 'beginner',
    question: 'What is the difference between DELETE, TRUNCATE, and DROP?',
    simpleAnswer: 'DELETE removes rows one by one (can filter). TRUNCATE removes all rows fast. DROP removes the entire table.',
    professionalAnswer: 'DELETE is a DML statement that removes rows individually, logs each deletion, supports WHERE clause, and can be rolled back. TRUNCATE is a DDL statement that deallocates data pages, is faster, resets identity columns, cannot have WHERE, and uses minimal logging. DROP is a DDL command that removes the entire table structure and data permanently.',
    example: 'DELETE: Remove one employee. TRUNCATE: Empty employees table. DROP: Remove employees table entirely.',
    sqlCode: `-- DELETE (DML) - Logged, can filter, slow
DELETE FROM Employees WHERE EmployeeID = 5;

-- TRUNCATE (DDL) - Fast, no filter, resets identity
TRUNCATE TABLE Employees;

-- DROP (DDL) - Removes table completely
DROP TABLE Employees;`,
    tips: [
      'Mention: DML vs DDL',
      'TRUNCATE cannot be used with FK references',
      'DELETE fires triggers, TRUNCATE does not',
      'DELETE can be rolled back (in transaction), TRUNCATE depends on context',
    ],
  },
  {
    id: 'iq-b2',
    level: 'beginner',
    question: 'What is the difference between WHERE and HAVING?',
    simpleAnswer: 'WHERE filters rows before grouping. HAVING filters groups after GROUP BY.',
    professionalAnswer: 'WHERE clause filters individual rows before any grouping occurs and cannot use aggregate functions. HAVING clause filters groups after GROUP BY has been applied and can use aggregate functions like COUNT(), SUM(), AVG().',
    example: 'WHERE filters employees by salary. HAVING filters departments by average salary.',
    sqlCode: `-- WHERE: filters rows
SELECT * FROM Employees
WHERE Salary > 50000;

-- HAVING: filters groups
SELECT Department, AVG(Salary) AS AvgSal
FROM Employees
GROUP BY Department
HAVING AVG(Salary) > 60000;`,
    tips: [
      'Order: WHERE → GROUP BY → HAVING',
      'WHERE cannot use aggregates',
      'HAVING requires GROUP BY (in most cases)',
      'Show example with both in same query',
    ],
  },
  {
    id: 'iq-b3',
    level: 'beginner',
    question: 'What is the difference between Primary Key and Foreign Key?',
    simpleAnswer: 'Primary Key uniquely identifies a row. Foreign Key links to a Primary Key in another table.',
    professionalAnswer: 'Primary Key is a column (or combination) that uniquely identifies each row in a table — it cannot be NULL and must be unique. Foreign Key is a column that references the Primary Key of another table, establishing a relationship between the two tables. A table can have only one Primary Key but multiple Foreign Keys.',
    example: 'EmployeeID is PK in Employees. DepartmentID in Employees is FK referencing Departments.DeptID.',
    sqlCode: `CREATE TABLE Employees (
  EmployeeID INT PRIMARY KEY,
  Name VARCHAR(100),
  DepartmentID INT,
  FOREIGN KEY (DepartmentID)
    REFERENCES Departments(DeptID)
);`,
    tips: [
      'PK: unique + not null',
      'FK: enforces referential integrity',
      'One PK per table, multiple FKs allowed',
      'FK can be NULL (optional relationship)',
    ],
  },
  {
    id: 'iq-b4',
    level: 'beginner',
    question: 'What are the different types of JOINs?',
    simpleAnswer: 'INNER (matches only), LEFT (all left + matches), RIGHT (all right + matches), FULL (all from both).',
    professionalAnswer: 'INNER JOIN returns only rows with matching values in both tables. LEFT (OUTER) JOIN returns all rows from left table plus matched rows from right (NULL if no match). RIGHT (OUTER) JOIN returns all from right plus matched from left. FULL OUTER JOIN returns all rows from both tables. CROSS JOIN produces cartesian product. SELF JOIN joins a table with itself.',
    example: 'Find all employees with their department — use INNER JOIN. Find all employees even without department — LEFT JOIN.',
    sqlCode: `-- INNER JOIN: matches only
SELECT e.Name, d.DeptName
FROM Employees e
INNER JOIN Departments d ON e.Department = d.DeptID;

-- LEFT JOIN: all employees + dept if exists
SELECT e.Name, d.DeptName
FROM Employees e
LEFT JOIN Departments d ON e.Department = d.DeptID;`,
    tips: [
      'Draw Venn diagrams in interview',
      'Default JOIN is INNER JOIN',
      'CROSS JOIN creates cartesian product',
      'SELF JOIN useful for hierarchies (manager)',
    ],
  },
  {
    id: 'iq-b5',
    level: 'beginner',
    question: 'What is the difference between UNION and UNION ALL?',
    simpleAnswer: 'UNION removes duplicates. UNION ALL keeps all rows (faster).',
    professionalAnswer: 'UNION combines results of multiple SELECT statements and removes duplicate rows by performing a DISTINCT operation. UNION ALL also combines results but keeps all rows including duplicates — making it faster because no deduplication overhead.',
    example: 'Combining two lists of customer IDs.',
    sqlCode: `-- UNION: removes duplicates
SELECT Name FROM Employees
UNION
SELECT DeptName FROM Departments;

-- UNION ALL: keeps duplicates (faster)
SELECT Name FROM Employees
UNION ALL
SELECT DeptName FROM Departments;`,
    tips: [
      'Use UNION ALL when duplicates are fine — better performance',
      'Both require same number of columns with compatible types',
      'Column names come from first SELECT',
      'ORDER BY at the end applies to whole result',
    ],
  },

  // ========= INTERMEDIATE =========
  {
    id: 'iq-i1',
    level: 'intermediate',
    question: 'What is Normalization? What are the normal forms?',
    simpleAnswer: 'Normalization organizes data to reduce redundancy. 1NF, 2NF, 3NF are most common.',
    professionalAnswer: 'Normalization is the process of organizing database tables to minimize data redundancy and dependency. 1NF: atomic values, no repeating groups. 2NF: 1NF + no partial dependency (all non-key columns depend on full PK). 3NF: 2NF + no transitive dependency. BCNF: stricter 3NF. Higher forms (4NF, 5NF) handle multi-valued dependencies.',
    example: 'Instead of storing customer address in every order, normalize into Customers and Orders tables.',
    tips: [
      'Mention real benefits: reduce redundancy, improve data integrity',
      'Know trade-off: over-normalization hurts performance (more JOINs)',
      'Denormalization is sometimes done for performance',
      'Be ready to explain with a practical example',
    ],
  },
  {
    id: 'iq-i2',
    level: 'intermediate',
    question: 'What are ACID properties?',
    simpleAnswer: 'Atomicity, Consistency, Isolation, Durability — guarantee reliable transactions.',
    professionalAnswer: 'ACID properties ensure database transactions are processed reliably. Atomicity: all operations succeed or all fail (all-or-nothing). Consistency: database moves from one valid state to another. Isolation: concurrent transactions don\'t interfere. Durability: once committed, changes persist even after system failure.',
    example: 'Bank transfer: if money leaves account A but fails to reach B, atomicity rolls it back.',
    tips: [
      'Use bank transfer as classic example',
      'Mention SQL Server uses these by default',
      'Isolation levels: READ UNCOMMITTED, READ COMMITTED, REPEATABLE READ, SERIALIZABLE',
      'Durability handled by transaction logs',
    ],
  },
  {
    id: 'iq-i3',
    level: 'intermediate',
    question: 'What is the difference between Clustered and Non-Clustered Index?',
    simpleAnswer: 'Clustered physically sorts data (1 per table). Non-clustered is a separate lookup structure (many allowed).',
    professionalAnswer: 'Clustered Index physically sorts and stores table data based on the indexed column — there can be only ONE per table, typically on the Primary Key. Non-Clustered Index creates a separate structure with pointers to the actual data rows — multiple can exist per table. Clustered is faster for range queries; non-clustered is better for specific lookups.',
    example: 'Clustered on EmployeeID (rows stored sorted). Non-clustered on Name (lookup table pointing to rows).',
    sqlCode: `-- Clustered (physical sort)
CREATE CLUSTERED INDEX IX_Emp_ID
ON Employees(EmployeeID);

-- Non-Clustered (lookup)
CREATE NONCLUSTERED INDEX IX_Emp_Name
ON Employees(Name);`,
    tips: [
      'Use book analogy: clustered = sorted book, non-clustered = index at back',
      'Only 1 clustered per table',
      'Up to 999 non-clustered in SQL Server',
      'Clustered usually on PK',
    ],
  },
  {
    id: 'iq-i4',
    level: 'intermediate',
    question: 'What is the difference between a Stored Procedure and a Function?',
    simpleAnswer: 'Procedure: called with EXEC, may return nothing. Function: must return value, usable in SELECT.',
    professionalAnswer: 'Stored Procedures are precompiled code blocks called with EXEC, can return zero or multiple values via OUTPUT parameters, support transactions and DML (INSERT/UPDATE/DELETE), and handle errors with TRY-CATCH. Functions MUST return a value, can be used directly in SELECT statements, cannot modify database state (no DML in scalar functions), and cannot use TRY-CATCH.',
    example: 'Procedure for inserting a new employee. Function for calculating bonus amount.',
    tips: [
      'Key: function MUST return, procedure may not',
      'Functions usable in SELECT, procedures aren\'t',
      'Procedures support transactions',
      'Functions can\'t have side effects (mostly)',
    ],
  },
  {
    id: 'iq-i5',
    level: 'intermediate',
    question: 'What is a Subquery? Types?',
    simpleAnswer: 'A query inside another query. Scalar, single-row, multi-row, correlated.',
    professionalAnswer: 'A subquery is a query nested inside SELECT, INSERT, UPDATE, DELETE, or another subquery. Types: Scalar (returns one value), Single-row (one row, multiple columns), Multi-row (multiple rows), Correlated (references outer query — executed per row), Nested (multiple levels). Can appear in SELECT, FROM, WHERE, HAVING clauses.',
    example: 'Find employees earning above company average.',
    sqlCode: `-- Scalar subquery
SELECT Name FROM Employees
WHERE Salary > (SELECT AVG(Salary) FROM Employees);

-- Correlated subquery
SELECT e1.Name, e1.Salary
FROM Employees e1
WHERE e1.Salary > (
  SELECT AVG(Salary) FROM Employees e2
  WHERE e2.Department = e1.Department
);`,
    tips: [
      'Explain correlated vs non-correlated',
      'Mention performance implications',
      'CTEs (WITH) often preferred over nested subqueries',
      'EXISTS often more efficient than IN with subqueries',
    ],
  },

  // ========= ADVANCED =========
  {
    id: 'iq-a1',
    level: 'advanced',
    question: 'What are Window Functions? ROW_NUMBER vs RANK vs DENSE_RANK?',
    simpleAnswer: 'Window functions calculate values across related rows without grouping. ROW_NUMBER = sequential, RANK = gaps on ties, DENSE_RANK = no gaps.',
    professionalAnswer: 'Window functions perform calculations across a set of rows related to the current row, using the OVER clause. Unlike GROUP BY, they don\'t collapse rows. ROW_NUMBER assigns sequential integers (1,2,3,4) — unique even on ties. RANK assigns equal ranks for ties and skips next numbers (1,1,3,4). DENSE_RANK assigns equal ranks without skipping (1,1,2,3).',
    example: 'Rank employees by salary within each department.',
    sqlCode: `SELECT Name, Department, Salary,
  ROW_NUMBER() OVER (PARTITION BY Department ORDER BY Salary DESC) AS RowNum,
  RANK() OVER (PARTITION BY Department ORDER BY Salary DESC) AS Rank,
  DENSE_RANK() OVER (PARTITION BY Department ORDER BY Salary DESC) AS DenseRank
FROM Employees;`,
    tips: [
      'Explain PARTITION BY for grouping',
      'Mention other window functions: LAG, LEAD, NTILE',
      'Running totals with SUM() OVER',
      'Great for top-N per group queries',
    ],
  },
  {
    id: 'iq-a2',
    level: 'advanced',
    question: 'How do you optimize a slow SQL query?',
    simpleAnswer: 'Use indexes, avoid SELECT *, filter early, check execution plan, rewrite subqueries.',
    professionalAnswer: 'Query optimization involves: (1) Using appropriate indexes on filtered/joined columns; (2) Avoiding SELECT * — only select needed columns; (3) Filtering early with WHERE before JOINs; (4) Using EXISTS instead of IN for subqueries when possible; (5) Avoiding functions on indexed columns in WHERE (breaks index usage); (6) Analyzing execution plan; (7) Updating statistics; (8) Using appropriate JOIN types; (9) Considering query hints; (10) Denormalization or materialized views for heavy reporting.',
    example: 'Replacing WHERE YEAR(Date) = 2024 with WHERE Date >= \'2024-01-01\' allows index usage.',
    tips: [
      'Always mention Execution Plan first',
      'SARGable predicates (Search Argument Able)',
      'Cover indexes include all needed columns',
      'Statistics must be up to date',
      'Know when to denormalize',
    ],
  },
  {
    id: 'iq-a3',
    level: 'advanced',
    question: 'What is a CTE? Recursive CTE?',
    simpleAnswer: 'CTE (WITH clause) is a temporary named result set. Recursive CTE references itself for hierarchical data.',
    professionalAnswer: 'Common Table Expression (CTE) is a temporary named result set defined with the WITH clause, improving readability of complex queries and allowing reuse within the same statement. A Recursive CTE contains an anchor member (initial query) and a recursive member (references the CTE itself) combined with UNION ALL — useful for hierarchical data like org charts or bill-of-materials.',
    example: 'Finding all managers of an employee up the hierarchy.',
    sqlCode: `-- Simple CTE
WITH HighEarners AS (
  SELECT * FROM Employees WHERE Salary > 75000
)
SELECT * FROM HighEarners;

-- Recursive CTE: find manager chain
WITH ManagerChain AS (
  -- Anchor: start employee
  SELECT EmployeeID, Name, ManagerID, 0 AS Level
  FROM Employees WHERE EmployeeID = 6
  UNION ALL
  -- Recursive: walk up to managers
  SELECT e.EmployeeID, e.Name, e.ManagerID, mc.Level + 1
  FROM Employees e
  INNER JOIN ManagerChain mc ON e.EmployeeID = mc.ManagerID
)
SELECT * FROM ManagerChain;`,
    tips: [
      'CTE improves readability vs nested subqueries',
      'Recursive CTE has anchor + recursive member',
      'Use MAXRECURSION hint to prevent infinite loops',
      'Great for hierarchical data',
    ],
  },
  {
    id: 'iq-a4',
    level: 'advanced',
    question: 'What is the difference between a View and a Materialized View?',
    simpleAnswer: 'View is virtual (runs query each time). Materialized View stores results physically (faster, needs refresh).',
    professionalAnswer: 'A View is a virtual table — a saved query that executes each time it\'s accessed, always showing current data but slower for complex queries. A Materialized View (Indexed View in SQL Server) physically stores the query results on disk with a clustered index, providing fast reads but requiring refresh when base data changes. Materialized views trade storage and write performance for read speed.',
    example: 'Dashboard query on millions of rows — materialize it for speed.',
    tips: [
      'SQL Server calls them Indexed Views',
      'Materialized views need refresh strategy',
      'Good for data warehousing',
      'Regular views always up-to-date',
    ],
  },
  {
    id: 'iq-a5',
    level: 'advanced',
    question: 'Explain Transaction Isolation Levels in SQL Server.',
    simpleAnswer: 'READ UNCOMMITTED (dirty reads), READ COMMITTED (default), REPEATABLE READ, SERIALIZABLE (strictest).',
    professionalAnswer: 'Isolation levels control how transactions see each other\'s changes. READ UNCOMMITTED allows dirty reads (lowest, fastest). READ COMMITTED (default) prevents dirty reads — only sees committed data. REPEATABLE READ prevents dirty and non-repeatable reads. SERIALIZABLE prevents all anomalies (phantom reads included) — strictest but slowest. SNAPSHOT uses row versioning for consistent reads without blocking.',
    example: 'Two users editing same record — isolation level decides who sees what.',
    sqlCode: `-- Set isolation level
SET TRANSACTION ISOLATION LEVEL READ COMMITTED;

BEGIN TRANSACTION;
  UPDATE Employees SET Salary = 80000
  WHERE EmployeeID = 1;
COMMIT;`,
    tips: [
      'Know the problems each level solves',
      'Dirty Read, Non-Repeatable Read, Phantom Read',
      'Higher isolation = more locks = slower',
      'SNAPSHOT is great for read-heavy workloads',
    ],
  },
];
