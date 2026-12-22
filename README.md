# Project Management Form

## Description

The Project Management Form is a web-based application developed using HTML, JavaScript, Bootstrap, and JsonPowerDB (JPDB).

It allows users to store, retrieve, and update project-related information in a database. Each project is uniquely identified using its Project ID.

The application provides three main operations: Save, Update, and Reset.

### Database Details

- **Database Name:** COLLEGE-DB
- **Relation Name:** PROJECT-TABLE
- **Primary Key:** Project ID

### Input Fields

- Project ID
- Project Name
- Assigned To
- Assignment Date
- Deadline

## Benefits of Using JsonPowerDB

- **Simple REST API:** Makes database operations easy to integrate with web applications.
- **Easy to Use:** Reduces the complexity involved in database connectivity and data management.
- **Schema-Free:** Provides flexibility when working with JSON-based data.
- **Fast Development:** Helps developers build database-driven applications with less setup.
- **Lightweight Integration:** Can be integrated into web applications using JavaScript and API requests.

## Scope of Functionalities

1. **Save Project:** Stores a new project record in the database.
2. **Retrieve Project:** Fetches existing project details using Project ID.
3. **Update Project:** Allows users to modify the details of an existing project.
4. **Reset Form:** Clears all input fields and restores the initial form state.
5. **Form Validation:** Checks that all required fields are filled before saving or updating.

## Technologies Used

- HTML5
- CSS3
- Bootstrap
- JavaScript
- jQuery
- JsonPowerDB

## Examples of Use

### Sample Input 1

| Field | Value |
|---|---|
| Project ID | PRJ101 |
| Project Name | Library Management System |
| Assigned To | Rahul Sharma |
| Assignment Date | 2026-12-22 |
| Deadline | 2027-01-20 |

### Sample Input 2

| Field | Value |
|---|---|
| Project ID | PRJ102 |
| Project Name | Online Food Ordering System |
| Assigned To | Priya Verma |
| Assignment Date | 2026-12-23 |
| Deadline | 2027-02-15 |

### Sample Input 3

| Field | Value |
|---|---|
| Project ID | PRJ103 |
| Project Name | Student Attendance System |
| Assigned To | Aman Gupta |
| Assignment Date | 2026-12-24 |
| Deadline | 2027-01-30 |

### Steps to Use

1. Enter a new Project ID.
2. Fill in all the required project details.
3. Click **Save** to store the project.
4. Enter an existing Project ID to retrieve its details.
5. Modify the required information and click **Update**.
6. Click **Reset** to clear the form and return to its initial state.

## Project Status

**Completed** – The project has been implemented and tested with sample project records.

## Release History

### Version 1.0.0 – Initial Release

- Created the Project Management Form interface.
- Integrated JsonPowerDB for database operations.
- Implemented Save, Update, and Reset functionalities.
- Added primary-key-based record retrieval.
- Implemented form validation and input-field controls.

## Sources

- [JsonPowerDB](https://login2explore.com/)
- [JsonPowerDB Documentation](https://login2explore.com/jpdb/)
- [Bootstrap](https://getbootstrap.com/)
- [jQuery](https://jquery.com/)
- [GitHub](https://github.com/)

---

**Developed as a Micro Project using JsonPowerDB.**
