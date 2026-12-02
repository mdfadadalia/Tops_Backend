
# 35 SQL Task-Based Practice Questions

**Level:** Beginner to Advanced  
**Topic:** SQL (Structured Query Language)  
**Total Questions:** 35  
**Type:** Practical / Task-Based Only

---

## Database Setup

Use the following tables to solve the tasks.

### 1. Employees

| Column | Data Type |
|---|---|
| emp_id | INT |
| emp_name | VARCHAR(100) |
| department_id | INT |
| salary | DECIMAL(10,2) |
| hire_date | DATE |
| city | VARCHAR(50) |
| manager_id | INT |

### 2. Departments

| Column | Data Type |
|---|---|
| department_id | INT |
| department_name | VARCHAR(100) |
| location | VARCHAR(100) |

### 3. Customers

| Column | Data Type |
|---|---|
| customer_id | INT |
| customer_name | VARCHAR(100) |
| email | VARCHAR(100) |
| city | VARCHAR(50) |

### 4. Orders

| Column | Data Type |
|---|---|
| order_id | INT |
| customer_id | INT |
| order_date | DATE |
| total_amount | DECIMAL(10,2) |
| status | VARCHAR(50) |

### 5. Products

| Column | Data Type |
|---|---|
| product_id | INT |
| product_name | VARCHAR(100) |
| category | VARCHAR(50) |
| price | DECIMAL(10,2) |
| stock | INT |

---
# MySQL – 35 SQL Questions and Answers

---

# Section 1: Basic SQL Tasks (1–10)

### 1. Display all records from the Employees table.

**Answer:**

```sql
SELECT *
FROM Employees;
```

### 2. Retrieve employee name, salary, and city of all employees.

**Answer:**

```sql
SELECT emp_name, salary, city
FROM Employees;
```

### 3. Display employees whose salary is greater than ₹50,000.

**Answer:**

```sql
SELECT *
FROM Employees
WHERE salary > 50000;
```

### 4. Find employees who belong to the IT department (department_id = 1).

**Answer:**

```sql
SELECT *
FROM Employees
WHERE department_id = 1;
```

### 5. Retrieve employees who live in Ahmedabad.

**Answer:**

```sql
SELECT *
FROM Employees
WHERE city = 'Ahmedabad';
```

### 6. Display employees whose salary is between ₹30,000 and ₹70,000.

**Answer:**

```sql
SELECT *
FROM Employees
WHERE salary BETWEEN 30000 AND 70000;
```

**Explanation:** BETWEEN includes both minimum and maximum values.

### 7. Find employees whose names start with the letter 'A'.

**Answer:**

```sql
SELECT *
FROM Employees
WHERE emp_name LIKE 'A%';
```

### 8. Retrieve employees whose city is Ahmedabad, Surat, or Vadodara.

**Answer:**

```sql
SELECT *
FROM Employees
WHERE city IN ('Ahmedabad', 'Surat', 'Vadodara');
```

### 9. Display employees in descending order of salary.

**Answer:**

```sql
SELECT *
FROM Employees
ORDER BY salary DESC;
```

### 10. Find the top 5 highest-paid employees.

**Answer:**

```sql
SELECT *
FROM Employees
ORDER BY salary DESC
LIMIT 5;
```

---

# Section 2: Filtering and Aggregate Functions (11–17)

### 11. Count the total number of employees.

**Answer:**

```sql
SELECT COUNT(*) AS total_employees
FROM Employees;
```

### 12. Find the maximum and minimum salary of employees.

**Answer:**

```sql
SELECT MAX(salary) AS maximum_salary, MIN(salary) AS minimum_salary
FROM Employees;
```

### 13. Calculate the average salary of all employees.

**Answer:**

```sql
SELECT AVG(salary) AS average_salary
FROM Employees;
```

### 14. Find the total salary paid to all employees.

**Answer:**

```sql
SELECT SUM(salary) AS total_salary
FROM Employees;
```

### 15. Count the number of employees in each department.

**Answer:**

```sql
SELECT department_id, COUNT(*) AS total_employees
FROM Employees
GROUP BY department_id;
```

### 16. Display departments where the average employee salary is greater than ₹60,000.

**Answer:**

```sql
SELECT department_id, AVG(salary) AS average_salary
FROM Employees
GROUP BY department_id
HAVING AVG(salary) > 60000;
```

### 17. Find the total number of products available in each category.

**Answer:**

```sql
SELECT category, COUNT(*) AS total_products
FROM Products
GROUP BY category;
```

---

# Section 3: SQL Joins (18–24)

### 18. Display employee names along with their department names using INNER JOIN.

**Answer:**

```sql
SELECT e.emp_name, d.department_name
FROM Employees e
INNER JOIN Departments d ON e.department_id = d.department_id;
```

### 19. Display all employees, including those who are not assigned to any department, using LEFT JOIN.

**Answer:**

```sql
SELECT e.emp_id, e.emp_name, d.department_name
FROM Employees e
LEFT JOIN Departments d ON e.department_id = d.department_id;
```

### 20. Display all departments along with their employees, including departments with no employees.

**Answer:**

```sql
SELECT d.department_id, d.department_name, e.emp_name
FROM Departments d
LEFT JOIN Employees e ON d.department_id = e.department_id;
```

### 21. Retrieve customer names along with their order IDs and order amounts.

**Answer:**

```sql
SELECT c.customer_name, o.order_id, o.total_amount
FROM Customers c
INNER JOIN Orders o ON c.customer_id = o.customer_id;
```

### 22. Display all customers who have never placed an order.

**Answer:**

```sql
SELECT c.customer_id, c.customer_name
FROM Customers c
LEFT JOIN Orders o ON c.customer_id = o.customer_id
WHERE o.order_id IS NULL;
```

### 23. Retrieve product names and categories, and display each category's total product count.

**Answer:**

```sql
SELECT category, COUNT(*) AS total_products
FROM Products
GROUP BY category;
```

### 24. Display employee names along with their manager names using SELF JOIN.

**Answer:**

```sql
SELECT e.emp_name AS employee_name, m.emp_name AS manager_name
FROM Employees e
LEFT JOIN Employees m ON e.manager_id = m.emp_id;
```

---

# Section 4: Subqueries and Advanced SQL (25–30)

### 25. Find employees whose salary is greater than the average salary of all employees.

**Answer:**

```sql
SELECT *
FROM Employees
WHERE salary > (SELECT AVG(salary) FROM Employees);
```

### 26. Retrieve the employee who receives the second-highest salary.

**Answer:**

```sql
SELECT *
FROM Employees
WHERE salary = (
    SELECT DISTINCT salary
    FROM Employees
    ORDER BY salary DESC
    LIMIT 1 OFFSET 1
);
```

### 27. Find the department with the highest average salary.

**Answer:**

```sql
SELECT d.department_id, d.department_name,AVG(e.salary) AS average_salary
FROM Departments d
INNER JOIN Employees e ON d.department_id = e.department_id
GROUP BY d.department_id, d.department_name
ORDER BY average_salary DESC
LIMIT 1;
```

### 28. Display customers who have placed more than 3 orders.

**Answer:**

```sql
SELECT c.customer_id, c.customer_name, COUNT(o.order_id) AS total_orders
FROM Customers c
INNER JOIN Orders o ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.customer_name
HAVING COUNT(o.order_id) > 3;
```

### 29. Find the product with the highest price in each category.

**Answer:**

```sql
SELECT product_id, product_name, category, price
FROM (
    SELECT
        p.*,
        RANK() OVER (
            PARTITION BY category
            ORDER BY price DESC
        ) AS product_rank
    FROM Products p
) AS ranked_products
WHERE product_rank = 1;
```
or 
```
SELECT p.product_id, p.product_name, p.category, p.price
FROM Products p
INNER JOIN ( SELECT category, MAX(price) AS max_price FROM Products GROUP BY category) AS temp
    ON p.category = temp.category AND p.price = temp.max_price;
```

### 30. Retrieve the second most expensive product from the Products table.

**Answer:**

```sql
SELECT *
FROM Products
ORDER BY price DESC
LIMIT 1 OFFSET 1;
```

---

# Section 5: Real-World SQL Tasks (31–35)

### 31. Display monthly sales revenue based on the Orders table.

**Answer:**

```sql
SELECT YEAR(order_date) AS sales_year, MONTH(order_date) AS sales_month, SUM(total_amount) AS monthly_revenue
FROM Orders
WHERE status = 'Completed'
GROUP BY YEAR(order_date), MONTH(order_date)
ORDER BY sales_year, sales_month;
```

### 32. Find customers who have placed orders worth more than ₹50,000 in total.

**Answer:**

```sql
SELECT c.customer_id, c.customer_name, SUM(o.total_amount) AS total_spent
FROM Customers c
INNER JOIN Orders o ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.customer_name
HAVING SUM(o.total_amount) > 50000;
```

### 33. Update the stock of a product after selling 5 units.

**Answer:**

```sql
UPDATE Products SET stock = stock - 5
WHERE product_id = 101
AND stock >= 5;
```

### 34. Delete all orders whose status is 'Cancelled' and whose order date is older than one year.

**Answer:**
Check
```sql
SELECT *
FROM Orders
WHERE status = 'Cancelled'
AND order_date < DATE_SUB(CURDATE(), INTERVAL 1 YEAR);
```
Delete
```sql
DELETE FROM Orders
WHERE status = 'Cancelled'
AND order_date < DATE_SUB(CURDATE(), INTERVAL 1 YEAR);
```

### 35. Generate a sales report showing customer name, total number of orders, total amount spent, average order amount, and highest order amount.

**Answer:**

```sql
SELECT
    c.customer_name,
    COUNT(o.order_id) AS total_orders,
    COALESCE(SUM(o.total_amount), 0) AS total_amount_spent,
    COALESCE(AVG(o.total_amount), 0) AS average_order_amount,
    COALESCE(MAX(o.total_amount), 0) AS highest_order_amount
FROM Customers c
LEFT JOIN Orders o
    ON c.customer_id = o.customer_id
GROUP BY
    c.customer_id,
    c.customer_name
ORDER BY total_amount_spent DESC;
```

**Explanation:**
- COUNT() calculates the number of orders.
- SUM() calculates total spending.
- AVG() calculates the average order amount.
- MAX() finds the highest order amount.
- LEFT JOIN includes customers who have never placed orders.
- COALESCE() replaces NULL with 0.

---