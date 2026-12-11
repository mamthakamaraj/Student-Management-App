
import React, { useState } from "react";

// Sample student records for demonstration
const sampleStudents = [
    {
        id: 1,
        name: "Arun Kumar",
        roll: "IT101",
        department: "Information Technology",
        year: "2nd Year",
        email: "arun@gmail.com",
        phone: "9876543210"
    },
    {
        id: 2,
        name: "Priya",
        roll: "IT102",
        department: "Information Technology",
        year: "2nd Year",
        email: "priya@gmail.com",
        phone: "9876543211"
    }
];

// Student Form Component
function StudentForm({
    formData,
    setFormData,
    onSave,
    editingId,
    onCancel
}) {

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    }

    function handleSubmit(e) {
        e.preventDefault();
        onSave();
    }

    return (
        <form onSubmit={handleSubmit} className="student-form">

            <div className="form-heading">
                <h2>
                    {editingId ? "Update Student" : "Register New Student"}
                </h2>

                <p>
                    {editingId
                        ? "Make changes to the student details below."
                        : "Fill in the details to add a student to your records."}
                </p>
            </div>

            <label>Student Name</label>
            <input
                type="text"
                name="name"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleChange}
                required
            />

            <label>Roll Number</label>
            <input
                type="text"
                name="roll"
                placeholder="Enter roll number"
                value={formData.roll}
                onChange={handleChange}
                required
            />

            <label>Department</label>
            <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
            >
                <option value="">Select Department</option>
                <option>Information Technology</option>
                <option>Computer Science</option>
                <option>Electronics</option>
                <option>Mechanical Engineering</option>
                <option>Civil Engineering</option>
            </select>

            <label>Academic Year</label>
            <select
                name="year"
                value={formData.year}
                onChange={handleChange}
                required
            >
                <option value="">Select Year</option>
                <option>1st Year</option>
                <option>2nd Year</option>
                <option>3rd Year</option>
                <option>4th Year</option>
            </select>

            <label>Email Address</label>
            <input
                type="email"
                name="email"
                placeholder="example@gmail.com"
                value={formData.email}
                onChange={handleChange}
                required
            />

            <label>Phone Number</label>
            <input
                type="tel"
                name="phone"
                placeholder="10-digit mobile number"
                value={formData.phone}
                onChange={handleChange}
                maxLength="10"
                pattern="[0-9]{10}"
                title="Enter a valid 10-digit phone number"
                required
            />

            <div className="form-buttons">

                <button type="submit" className="primary-btn">
                    {editingId ? "Update Student" : "Register Student"}
                </button>

                {editingId && (
                    <button
                        type="button"
                        className="cancel-btn"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>
                )}

            </div>

        </form>
    );
}

// Student List Component
function StudentList({ students, onEdit, onDelete }) {

    return (
        <div className="student-list">

            <h2>Registered Students</h2>

            {students.length === 0 ? (

                <div className="empty-message">
                    <h3>No students found!</h3>
                    <p>Try another search or register a new student.</p>
                </div>

            ) : (

                <div className="table-container">

                    <table>

                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Roll No.</th>
                                <th>Department</th>
                                <th>Year</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {students.map((student) => (

                                <tr key={student.id}>

                                    <td>{student.name}</td>
                                    <td>{student.roll}</td>
                                    <td>{student.department}</td>
                                    <td>{student.year}</td>
                                    <td>{student.email}</td>
                                    <td>{student.phone}</td>

                                    <td>
                                        <button
                                            className="edit-btn"
                                            onClick={() => onEdit(student)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() => onDelete(student.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

        </div>
    );
}

// Main App Component
function App() {

    const [students, setStudents] = useState(() => {
        const saved = localStorage.getItem("students");

        return saved ? JSON.parse(saved) : sampleStudents;
    });

    const [formData, setFormData] = useState({
        name: "",
        roll: "",
        department: "",
        year: "",
        email: "",
        phone: ""
    });

    const [search, setSearch] = useState("");

    const [editingId, setEditingId] = useState(null);

    const [message, setMessage] = useState("");

    // Save records in browser storage
    function saveStudents(data) {
        setStudents(data);
        localStorage.setItem("students", JSON.stringify(data));
    }

    // Register or Update Student
    function handleSave() {

        const name = formData.name.trim();
        const roll = formData.roll.trim().toUpperCase();
        const email = formData.email.trim();

        if (!name || !roll || !email) {
            setMessage("Please fill in all required fields.");
            return;
        }

        const duplicate = students.some(
            student =>
                student.roll.toUpperCase() === roll &&
                student.id !== editingId
        );

        if (duplicate) {
            setMessage("This roll number is already registered.");
            return;
        }

        let updatedStudents;

        if (editingId) {

            updatedStudents = students.map(student =>
                student.id === editingId
                    ? { ...formData, name, roll, email, id: editingId }
                    : student
            );

            setMessage("Student details updated successfully!");

        } else {

            const newStudent = {
                ...formData,
                name,
                roll,
                email,
                id: Date.now()
            };

            updatedStudents = [...students, newStudent];

            setMessage("Student registered successfully!");

        }

        saveStudents(updatedStudents);
        resetForm();
    }

    // Reset Form
    function resetForm() {

        setFormData({
            name: "",
            roll: "",
            department: "",
            year: "",
            email: "",
            phone: ""
        });

        setEditingId(null);
    }

    // Edit Student
    function handleEdit(student) {

        setFormData({
            name: student.name,
            roll: student.roll,
            department: student.department,
            year: student.year,
            email: student.email,
            phone: student.phone
        });

        setEditingId(student.id);

        setMessage("You are editing " + student.name);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // Delete Student
    function handleDelete(id) {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (confirmDelete) {

            const updatedStudents = students.filter(
                student => student.id !== id
            );

            saveStudents(updatedStudents);

            if (editingId === id) {
                resetForm();
            }

            setMessage("Student deleted successfully!");
        }
    }

    // Search Students
    const filteredStudents = students.filter(student => {

        const value = search.toLowerCase();

        return (
            student.name.toLowerCase().includes(value) ||
            student.roll.toLowerCase().includes(value) ||
            student.department.toLowerCase().includes(value)
        );

    });

    return (

        <div className="app-container">

            <header className="header">

                <div>
                    <h1>StudentHub</h1>
                    <p>Your student records, all in one place.</p>
                </div>

                <span className="header-tag">
                    Student Management
                </span>

            </header>

            <main>

                <section className="welcome-section">

                    <div>
                        <p className="welcome-label">YOUR CAMPUS SPACE</p>

                        <h2>Hello! Welcome to StudentHub 👋</h2>

                        <p>
                            Keep your student information organised.
                            Register, search and manage records easily.
                        </p>
                    </div>

                </section>

                <section className="stats">

                    <div className="stat-card">
                        <h3>{students.length}</h3>
                        <p>Total Students</p>
                    </div>

                    <div className="stat-card">
                        <h3>{filteredStudents.length}</h3>
                        <p>Search Results</p>
                    </div>

                    <div className="stat-card">
                        <h3>6</h3>
                        <p>Student Details Fields</p>
                    </div>

                </section>

                {message && (
                    <div className="message">
                        {message}
                        <button onClick={() => setMessage("")}>×</button>
                    </div>
                )}

                <StudentForm
                    formData={formData}
                    setFormData={setFormData}
                    onSave={handleSave}
                    editingId={editingId}
                    onCancel={resetForm}
                />

                <section className="search-section">

                    <div>
                        <h2>Find a Student</h2>
                        <p>Search by name, roll number or department.</p>
                    </div>

                    <input
                        type="text"
                        placeholder="Search student details..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </section>

                <StudentList
                    students={filteredStudents}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />

            </main>

            <footer>

                <h3>StudentHub</h3>

                <p>
                    Made with care to make student record
                    management simple and easy.
                </p>

                <p>© 2026 Student Registration and Management App</p>

            </footer>

        </div>

    );
}

export default App;
