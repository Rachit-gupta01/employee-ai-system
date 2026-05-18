import { useState } from "react";
import { addEmployee } from "../api/employeeApi";

function EmployeeForm() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    skills: "",
    performanceScore: "",
    experience: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const employeeData = {
        ...formData,
        skills: formData.skills.split(","),
      };

      await addEmployee(employeeData);

      alert("Employee Added Successfully");

      setFormData({
        name: "",
        email: "",
        department: "",
        skills: "",
        performanceScore: "",
        experience: "",
      });

    } catch (error) {
      console.log(error);
      alert("Error Adding Employee");
    }
  };
  return (
    <div className="card shadow p-4">
      <h3 className="mb-3 text-center text-primary">
        Add Employee
      </h3>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Employee Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          className="form-control mb-3"
          placeholder="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Department"
          name="department"
          value={formData.department}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Skills (React,Node,MongoDB)"
          name="skills"
          value={formData.skills}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          className="form-control mb-3"
          placeholder="Performance Score"
          name="performanceScore"
          value={formData.performanceScore}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          className="form-control mb-3"
          placeholder="Experience"
          name="experience"
          value={formData.experience}
          onChange={handleChange}
          required
        />

        <button className="btn btn-primary w-100">
          Add Employee
        </button>
      </form>
    </div>
  );
}

export default EmployeeForm;
        
