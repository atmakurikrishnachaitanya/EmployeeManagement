
import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

// Backend API URL
const API_URL = import.meta.env.VITE_API_URL;
const EMPLOYEES_URL = `${API_URL}/api/employees`;
function App() {

    // State variables
    const [employees, setEmployees] = useState([]);

    const [form, setForm] = useState({
        name: "",
        email: "",
        department: "",
        salary: ""
    });

    const [editId, setEditId] = useState(null);

    const fetchEmployees = useCallback(async () => {
        try {
            const response = await axios.get(EMPLOYEES_URL);
            setEmployees(response.data);
        } catch (error) {
            console.log("Error fetching employees:", error);
        }
    }, []);

    // Load employees when component starts
    useEffect(() => {
        fetchEmployees();
    }, [fetchEmployees]);

    // Handle input changes
    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    // 2. INSERT OR UPDATE EMPLOYEE
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            if (editId) {

                // UPDATE
                await axios.put(
                    `${EMPLOYEES_URL}/${editId}`,
                    {
                        ...form,
                        salary: Number(form.salary)
                    }
                );

                alert("Employee Updated Successfully");

            } else {

                // INSERT
                await axios.post(
                    EMPLOYEES_URL,
                    {
                        ...form,
                        salary: Number(form.salary)
                    }
                );

                alert("Employee Added Successfully");
            }

            // Clear form
            setForm({
                name: "",
                email: "",
                department: "",
                salary: ""
            });

            setEditId(null);

            // Refresh employee list
            fetchEmployees();

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Operation Failed"
            );

        }
    };

    // 3. EDIT EMPLOYEE
    const handleEdit = (employee) => {

        setForm({
            name: employee.name,
            email: employee.email,
            department: employee.department,
            salary: employee.salary
        });

        setEditId(employee._id);
    };

    // 4. DELETE EMPLOYEE
    const handleDelete = async (id) => {

        if (!window.confirm("Do you want to delete this employee?")) {
            return;
        }

        try {

            await axios.delete(`${EMPLOYEES_URL}/${id}`);

            alert("Employee Deleted Successfully");

            fetchEmployees();

        } catch (error) {

            alert("Delete Failed");
            console.log(error);
        }
    };

    return (

        <div className="container">

            <h1>Employee Management System</h1>

            {/* Employee Form */}

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Employee Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Employee Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="department"
                    placeholder="Department"
                    value={form.department}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="salary"
                    placeholder="Salary"
                    value={form.salary}
                    onChange={handleChange}
                    min="0"
                    required
                />

                <button type="submit">
                    {editId ? "Update Employee" : "Add Employee"}
                </button>

            </form>

            {/* Employee List */}

            <h2>Employee Details</h2>

            <table>

                <thead>

                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Salary</th>
                        <th>Actions</th>
                    </tr>

                </thead>

                <tbody>

                    {employees.map((employee) => (

                        <tr key={employee._id}>

                            <td>{employee.name}</td>

                            <td>{employee.email}</td>

                            <td>{employee.department}</td>

                            <td>{employee.salary}</td>

                            <td>

                                <button
                                    type="button"
                                    onClick={() => handleEdit(employee)}
                                >
                                    Edit
                                </button>

                                <button
                                    type="button"
                                    onClick={() => handleDelete(employee._id)}
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default App;
