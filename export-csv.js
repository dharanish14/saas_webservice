
const fs = require("fs");

const data = JSON.parse(fs.readFileSync("db.json", "utf8"));
const employees = data.employees;

const columns = [
  "id",
  "username",
  "employeeId",
  "firstname",
  "lastname",
  "preferredName",
  "email",
  "department",
  "location",
  "employeeType",
  "company",
  "description",
  "status"
];

const escapeCSV = (value) =>
  `"${String(value ?? "").replace(/"/g, '""')}"`;

const csv = [
  columns.join(","),
  ...employees.map(employee =>
    columns.map(column => escapeCSV(employee[column])).join(",")
  )
].join("\n");

fs.writeFileSync("employees.csv", csv, "utf8");

console.log(`Exported ${employees.length} employees to employees.csv`);
