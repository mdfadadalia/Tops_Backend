# MongoDB Complete Command & Syntax Reference

A practical MongoDB `mongosh` reference covering database and collection
management, CRUD, queries, search, updates, deletes, sorting,
pagination, joins, aggregation, indexes, and administration.

> Run these examples in `mongosh`. The examples use a database named
> `company_db` and collections such as `employees` and `departments`.
> Some commands change or delete data; test them on sample data first.

## 1. Database commands

``` javascript
// List databases
show dbs

// Switch to a database (created physically when data/collection is created)
use company_db

// Show current database
db

// Database statistics
db.stats()

// Drop the current database
db.dropDatabase()
```

## 2. Collection commands

``` javascript
// Create a collection
db.createCollection("employees")

// Create a collection with document validation
db.createCollection("students", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "email"],
      properties: {
        name: { bsonType: "string" },
        email: { bsonType: "string" },
        age: { bsonType: "int" }
      }
    }
  }
})

// List collections
show collections

// Rename a collection
db.employees.renameCollection("staff")

// Drop a collection
db.staff.drop()
```

## 3. Insert documents (CREATE)

``` javascript
// Insert one document
db.employees.insertOne({
  name: "Rahul",
  age: 30,
  department: "IT",
  salary: 45000
})

// Insert multiple documents
db.employees.insertMany([
  { name: "Amit", age: 28, department: "HR", salary: 35000 },
  { name: "Priya", age: 32, department: "IT", salary: 55000 },
  { name: "Raj", age: 35, department: "Finance", salary: 60000 }
])
```

## 4. Find documents (READ / SELECT)

``` javascript
// Find all documents
db.employees.find()

// Find all documents explicitly
db.employees.find({})

// Find one matching document
db.employees.findOne({ name: "Rahul" })

// Exact match
db.employees.find({ department: "IT" })

// AND (comma-separated conditions are AND)
db.employees.find({ department: "IT", age: 30 })

// Explicit AND
db.employees.find({
  $and: [
    { department: "IT" },
    { age: { $gte: 25 } }
  ]
})

// OR
db.employees.find({
  $or: [
    { department: "IT" },
    { department: "HR" }
  ]
})

// NOT equal
db.employees.find({ department: { $ne: "IT" } })

// NOR: documents matching neither condition
db.employees.find({
  $nor: [
    { department: "IT" },
    { salary: { $lt: 30000 } }
  ]
})
```

## 5. Query comparison operators

  Operator   Meaning
  ---------- ----------------------------------------
  `$eq`      Equal
  `$ne`      Not equal
  `$gt`      Greater than
  `$gte`     Greater than or equal
  `$lt`      Less than
  `$lte`     Less than or equal
  `$in`      Matches any value in an array
  `$nin`     Matches none of the values in an array

``` javascript
// Equal
db.employees.find({ salary: { $eq: 45000 } })

// Greater than
db.employees.find({ salary: { $gt: 40000 } })

// Greater than or equal
db.employees.find({ salary: { $gte: 40000 } })

// Less than
db.employees.find({ age: { $lt: 30 } })

// Less than or equal
db.employees.find({ age: { $lte: 30 } })

// Range: salary between 30000 and 60000
db.employees.find({
  salary: { $gte: 30000, $lte: 60000 }
})

// Match any listed department
db.employees.find({ department: { $in: ["IT", "HR"] } })

// Exclude listed departments
db.employees.find({ department: { $nin: ["IT", "HR"] } })
```

## 6. Search with regular expressions and text indexes

``` javascript
// Case-sensitive contains search
db.employees.find({ name: { $regex: "ah" } })

// Case-insensitive search
db.employees.find({ name: { $regex: "rahul", $options: "i" } })

// Name starts with R
db.employees.find({ name: { $regex: "^R", $options: "i" } })

// Name ends with l
db.employees.find({ name: { $regex: "l$", $options: "i" } })

// Create a text index (a collection can have one text index definition)
db.employees.createIndex({ name: "text", department: "text" })

// Full-text search
db.employees.find({ $text: { $search: "Rahul IT" } })

// Sort text-search results by text score
db.employees.find(
  { $text: { $search: "Rahul IT" } },
  { score: { $meta: "textScore" } }
).sort({ score: { $meta: "textScore" } })
```

## 7. Projection (select specific fields)

``` javascript
// Include name and salary; hide _id
db.employees.find({}, { name: 1, salary: 1, _id: 0 })

// Exclude salary
db.employees.find({}, { salary: 0 })

// Projection with a filter
db.employees.find(
  { department: "IT" },
  { name: 1, department: 1, _id: 0 }
)
```

> In a normal projection, inclusion and exclusion generally cannot be
> mixed, except for excluding `_id` from an inclusion projection.

## 8. Update documents

``` javascript
// Update one matching document
db.employees.updateOne(
  { name: "Rahul" },
  { $set: { salary: 50000 } }
)

// Update all matching documents
db.employees.updateMany(
  { department: "IT" },
  { $set: { location: "Rajkot" } }
)

// Increment a number
db.employees.updateOne(
  { name: "Rahul" },
  { $inc: { salary: 5000 } }
)

// Decrement a number
db.employees.updateOne(
  { name: "Rahul" },
  { $inc: { salary: -2000 } }
)

// Multiply a number
db.employees.updateOne(
  { name: "Rahul" },
  { $mul: { salary: 1.10 } }
)

// Add/set a field
db.employees.updateOne(
  { name: "Rahul" },
  { $set: { status: "ACTIVE" } }
)

// Remove a field
db.employees.updateOne(
  { name: "Rahul" },
  { $unset: { status: "" } }
)

// Rename a field
db.employees.updateMany(
  {},
  { $rename: { department: "dept" } }
)

// Replace the whole document (except immutable _id)
db.employees.replaceOne(
  { name: "Rahul" },
  { name: "Rahul", age: 31, department: "IT", salary: 60000 }
)

// Upsert: update if matched, otherwise insert
db.employees.updateOne(
  { name: "Karan" },
  { $set: { salary: 40000, department: "IT" } },
  { upsert: true }
)
```

## 9. Delete documents

``` javascript
// Delete one matching document
db.employees.deleteOne({ name: "Rahul" })

// Delete all matching documents
db.employees.deleteMany({ department: "HR" })

// Delete every document in the collection (keeps collection and indexes)
db.employees.deleteMany({})

// Drop the entire collection
db.employees.drop()
```

> **Warning:** `deleteMany({})`, `drop()`, and `dropDatabase()` are
> destructive. Verify the database and filter before running them.

## 10. Sorting, limit, skip, count and distinct

``` javascript
// Ascending sort
db.employees.find().sort({ salary: 1 })

// Descending sort
db.employees.find().sort({ salary: -1 })

// Sort by department, then salary descending
db.employees.find().sort({ department: 1, salary: -1 })

// Limit results
db.employees.find().limit(5)

// Skip results
db.employees.find().skip(5)

// Pagination: page 2, 10 records per page (zero-based skip)
db.employees.find().sort({ _id: 1 }).skip(10).limit(10)

// Count all documents
db.employees.countDocuments()

// Count matching documents
db.employees.countDocuments({ department: "IT" })

// Fast estimated count of all documents
db.employees.estimatedDocumentCount()

// Unique department values
db.employees.distinct("department")
```

## 11. JOIN using `$lookup`

MongoDB performs join-like operations with `$lookup` in an aggregation
pipeline.

Example `employees` document:

``` javascript
{ _id: 1, name: "Rahul", department_id: 101 }
```

Example `departments` document:

``` javascript
{ _id: 101, department_name: "IT" }
```

SQL equivalent:

``` sql
SELECT e.name, d.department_name
FROM employees e
LEFT JOIN departments d
  ON e.department_id = d._id;
```

MongoDB equivalent:

``` javascript
db.employees.aggregate([
  {
    $lookup: {
      from: "departments",
      localField: "department_id",
      foreignField: "_id",
      as: "department_details"
    }
  },
  {
    $unwind: {
      path: "$department_details",
      preserveNullAndEmptyArrays: true
    }
  },
  {
    $project: {
      _id: 0,
      name: 1,
      department_name: "$department_details.department_name"
    }
  }
])
```

Other related stages:

``` javascript
// Combine pipeline results with another collection
db.employees.aggregate([
  { $project: { name: 1 } },
  { $unionWith: "staff" }
])

// Recursive relationship lookup (example structure must match your data)
db.categories.aggregate([
  {
    $graphLookup: {
      from: "categories",
      startWith: "$parent_id",
      connectFromField: "parent_id",
      connectToField: "_id",
      as: "ancestors"
    }
  }
])
```

## 12. Aggregation (GROUP BY, SUM, AVG)

``` javascript
// Group by department and calculate totals/averages
db.employees.aggregate([
  {
    $group: {
      _id: "$department",
      total_employees: { $sum: 1 },
      average_salary: { $avg: "$salary" },
      maximum_salary: { $max: "$salary" },
      minimum_salary: { $min: "$salary" }
    }
  }
])

// Total salary for all employees
db.employees.aggregate([
  {
    $group: {
      _id: null,
      total_salary: { $sum: "$salary" }
    }
  }
])

// Filter first, then group
db.employees.aggregate([
  { $match: { salary: { $gte: 30000 } } },
  {
    $group: {
      _id: "$department",
      total_salary: { $sum: "$salary" }
    }
  }
])

// Group and sort by employee count
db.employees.aggregate([
  { $group: { _id: "$department", total: { $sum: 1 } } },
  { $sort: { total: -1 } }
])

// Select fields and calculate a derived value
db.employees.aggregate([
  {
    $project: {
      name: 1,
      annual_salary: { $multiply: ["$salary", 12] }
    }
  }
])
```

Common aggregation stages:

  Stage                   Purpose
  ----------------------- ----------------------------------------
  `$match`                Filter documents
  `$project`              Include, exclude or calculate fields
  `$group`                Group and calculate values
  `$sort`                 Sort results
  `$limit`                Limit results
  `$skip`                 Skip results
  `$lookup`               Join another collection
  `$unwind`               Deconstruct an array
  `$count`                Count pipeline documents
  `$addFields` / `$set`   Add or modify fields
  `$unset`                Remove fields
  `$replaceRoot`          Replace document root
  `$facet`                Run multiple sub-pipelines
  `$bucket`               Group values into ranges
  `$merge`                Write results to a collection
  `$out`                  Write pipeline results to a collection

## 13. Update operators and array operations

  Operator         Purpose
  ---------------- ---------------------------------------------
  `$set`           Set field value
  `$unset`         Remove field
  `$inc`           Increment/decrement
  `$mul`           Multiply
  `$min`           Set field only if new value is lower
  `$max`           Set field only if new value is higher
  `$rename`        Rename a field
  `$currentDate`   Set current date/time
  `$push`          Append array element
  `$addToSet`      Append only if not already present
  `$pull`          Remove matching array elements
  `$pop`           Remove first or last array element
  `$each`          Apply an array operation to multiple values
  `$position`      Choose insertion position with `$push`
  `$slice`         Limit array length with `$push`

``` javascript
// Add one array item
db.employees.updateOne(
  { name: "Rahul" },
  { $push: { skills: "MongoDB" } }
)

// Add multiple items
db.employees.updateOne(
  { name: "Rahul" },
  { $push: { skills: { $each: ["Node.js", "React"] } } }
)

// Add only if not already present
db.employees.updateOne(
  { name: "Rahul" },
  { $addToSet: { skills: "Python" } }
)

// Remove matching array item(s)
db.employees.updateOne(
  { name: "Rahul" },
  { $pull: { skills: "React" } }
)

// Remove last array element (use -1 for first)
db.employees.updateOne(
  { name: "Rahul" },
  { $pop: { skills: 1 } }
)

// Set current date
db.employees.updateOne(
  { name: "Rahul" },
  { $currentDate: { updated_at: true } }
)
```

## 14. Array and embedded-document queries

``` javascript
// Find documents where skills array contains "React"
db.employees.find({ skills: "React" })

// Match all specified array values (array can contain additional values)
db.employees.find({ skills: { $all: ["React", "MongoDB"] } })

// Match array of exactly 3 elements
db.employees.find({ skills: { $size: 3 } })

// Match an embedded document field
db.employees.find({ "address.city": "Rajkot" })

// Match array elements using multiple conditions on the same element
db.employees.find({
  results: {
    $elemMatch: {
      subject: "Math",
      marks: { $gte: 80 }
    }
  }
})

// Check whether a field exists
db.employees.find({ email: { $exists: true } })

// Check BSON type
db.employees.find({ age: { $type: "int" } })
```

## 15. Indexes and query performance

``` javascript
// Create ascending index
db.employees.createIndex({ name: 1 })

// Create descending index
db.employees.createIndex({ salary: -1 })

// Compound index
db.employees.createIndex({ department: 1, salary: -1 })

// Unique index
db.employees.createIndex({ email: 1 }, { unique: true })

// List indexes
db.employees.getIndexes()

// Drop an index by its name
db.employees.dropIndex("name_1")

// Explain query execution statistics
db.employees.find({ department: "IT" }).explain("executionStats")
```

## 16. Useful administration and inspection commands

``` javascript
// Show databases
show dbs

// Show collections
show collections

// Collection statistics
db.employees.stats()

// Current database statistics
db.stats()

// List indexes
db.employees.getIndexes()

// Validate collection
db.employees.validate()

// List users for current database
show users

// Server status
db.serverStatus()

// Current operations
db.currentOp()
```

Some administrative commands require suitable database privileges.

## 17. SQL vs MongoDB quick comparison

  -----------------------------------------------------------------------
  SQL / MySQL                         MongoDB
  ----------------------------------- -----------------------------------
  `CREATE DATABASE`                   `use database_name` (created on
                                      first write/create)

  `CREATE TABLE`                      `db.createCollection()`

  `INSERT INTO`                       `insertOne()` / `insertMany()`

  `SELECT *`                          `find()`

  `SELECT ... WHERE`                  `find(filter)`

  Select specific columns             `find(filter, projection)`

  `UPDATE`                            `updateOne()` / `updateMany()`

  `DELETE`                            `deleteOne()` / `deleteMany()`

  `JOIN`                              `$lookup`

  `GROUP BY`                          `$group`

  `ORDER BY`                          `sort()`

  `LIMIT`                             `limit()`

  `OFFSET`                            `skip()`

  `COUNT(*)`                          `countDocuments()`

  `DISTINCT`                          `distinct()`

  `CREATE INDEX`                      `createIndex()`

  `DROP TABLE`                        `drop()`
  -----------------------------------------------------------------------

## 18. Complete practice workflow

Run this sequence in a test database:

``` javascript
// 1. Select database
use company_db

// 2. Insert sample employees
db.employees.insertMany([
  { name: "Amit", age: 25, salary: 30000, department: "IT" },
  { name: "Rahul", age: 30, salary: 45000, department: "HR" },
  { name: "Priya", age: 28, salary: 50000, department: "IT" },
  { name: "Raj", age: 35, salary: 60000, department: "Finance" }
])

// 3. Find all employees
db.employees.find()

// 4. Find IT employees
db.employees.find({ department: "IT" })

// 5. Find salary above 40000
db.employees.find({ salary: { $gt: 40000 } })

// 6. Update Rahul's salary
db.employees.updateOne(
  { name: "Rahul" },
  { $set: { salary: 55000 } }
)

// 7. Increase IT salaries by 10%
db.employees.updateMany(
  { department: "IT" },
  { $mul: { salary: 1.10 } }
)

// 8. Sort salary descending
db.employees.find().sort({ salary: -1 })

// 9. Group by department
db.employees.aggregate([
  {
    $group: {
      _id: "$department",
      total: { $sum: 1 },
      average_salary: { $avg: "$salary" }
    }
  }
])

// 10. Delete Raj
db.employees.deleteOne({ name: "Raj" })
```

## 19. Learning things

1.  **Fundamentals:** databases, collections, documents, BSON, insert
    and find.
2.  **CRUD:** update, delete, projection, query operators and
    pagination.
3.  **Advanced queries:** regex, arrays, nested documents and
    aggregation.
4.  **Relationships:** `$lookup`, embedded documents, references and
    transactions.
5.  **Performance:** indexes, explain plans, schema design and
    optimization.
6.  **Backend development:** MongoDB with Node.js, Express.js, Mongoose
    and REST APIs.

## 20. Official documentation

-   [MongoDB Manual](https://www.mongodb.com/docs/manual/)
-   [MongoDB Shell
    (`mongosh`)](https://www.mongodb.com/docs/mongodb-shell/)
-   [Query and Projection
    Operators](https://www.mongodb.com/docs/manual/reference/operator/query/)
-   [Aggregation
    Pipeline](https://www.mongodb.com/docs/manual/core/aggregation-pipeline/)
-   [Indexes](https://www.mongodb.com/docs/manual/indexes/)

------------------------------------------------------------------------

