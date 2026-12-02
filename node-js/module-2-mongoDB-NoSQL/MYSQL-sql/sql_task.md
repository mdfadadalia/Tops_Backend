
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

## Section 1: Basic SQL Tasks (1–10)

1. Write a query to display all records from the Employees table.

2. Retrieve only the employee name, salary, and city of all employees.

3. Display employees whose salary is greater than ₹50,000.

4. Find all employees who belong to the IT department (department_id = 1).

5. Retrieve employees who live in Ahmedabad.

6. Display employees whose salary is between ₹30,000 and ₹70,000.

7. Find employees whose names start with the letter 'A'.

8. Retrieve employees whose city is either Ahmedabad, Surat, or Vadodara.

9. Display employees in descending order of their salary.

10. Find the top 5 highest-paid employees.

---

## Section 2: Filtering and Aggregate Functions (11–17)

11. Count the total number of employees in the Employees table.

12. Find the maximum and minimum salary of employees.

13. Calculate the average salary of all employees.

14. Find the total salary paid to all employees.

15. Count the number of employees in each department.

16. Display departments where the average employee salary is greater than ₹60,000.

17. Find the total number of products available in each category.

---

## Section 3: SQL Joins (18–24)

18. Display employee names along with their department names using INNER JOIN.

19. Display all employees, including those who are not assigned to any department, using LEFT JOIN.

20. Display all departments along with their employees, including departments with no employees.

21. Retrieve customer names along with their order IDs and order amounts.

22. Display all customers who have never placed an order.

23. Retrieve product names and their categories from the Products table, and display each category's total product count.

24. Display employee names along with their manager names using a SELF JOIN.

---

## Section 4: Subqueries and Advanced SQL (25–30)

25. Find employees whose salary is greater than the average salary of all employees.

26. Retrieve the employee who receives the second-highest salary.

27. Find the department with the highest average salary.

28. Display customers who have placed more than 3 orders.

29. Find the product with the highest price in each category.

30. Retrieve the second most expensive product from the Products table.

---

## Section 5: Real-World SQL Tasks (31–35)

31. Write a query to display monthly sales revenue based on the Orders table.

32. Find customers who have placed orders worth more than ₹50,000 in total.

33. Write a query to update the stock of a product after selling 5 units.

34. Delete all orders whose status is 'Cancelled' and whose order date is older than one year.

35. Create a query to generate a sales report showing:
    - Customer name
    - Total number of orders
    - Total amount spent
    - Average order amount
    - Highest order amount

---

## Practice Guidelines

- Solve all 35 tasks using SQL queries.
- Use MySQL, PostgreSQL, or SQL Server.
- Try solving each question without looking at solutions.
- Use JOINs, GROUP BY, HAVING, subqueries, and window functions wherever appropriate.
- Test your queries with sample data.

---

**Goal:** Build practical SQL skills by solving real-world database problems.
