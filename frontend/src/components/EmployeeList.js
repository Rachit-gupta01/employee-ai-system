import { useEffect, useState } from "react";

import {
  getEmployees,
  deleteEmployee,
  getAIRecommendation,
} from "../api/employeeApi";

function EmployeeList() {

  const [employees, setEmployees] = useState([]);

  const fetchEmployees = async () => {
    try {
      const res = await getEmployees();

      setEmployees(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);
  const handleDelete = async (id) => {

    await deleteEmployee(id);

    fetchEmployees();
  };

  const handleAI = async (employee) => {

    const res = await getAIRecommendation(employee);

    alert(res.data.choices[0].message.content);
  };

  return (
    <div>
      <h3 className="mb-3 text-primary">
        Employee List
      </h3>

      <div className="row">

        {employees.map((emp) => (

          <div className="col-md-6 mb-4" key={emp._id}>

            <div className="card shadow h-100"><div className="card-body">

                <h4 className="text-primary fw-bold">
                  {emp.name}
                </h4>

                <p>
                  <strong>Email:</strong> {emp.email}
                </p>

                <p>
                  <strong>Department:</strong> {emp.department}
                </p>

                <p>
                  <strong>Skills:</strong>
                  {" "}
                  {emp.skills.join(", ")}
                </p>

                <p>
                  <strong>Performance:</strong>
                  {" "}
                  {emp.performanceScore}
                </p>
                 <p>
                  <strong>Experience:</strong>
                  {" "}
                  {emp.experience} Years
                </p>

                <div className="d-flex gap-2">

                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(emp._id)}
                  >
                    Delete
                  </button>

                  <button
                    className="btn btn-success"
                    onClick={() => handleAI(emp)}
                  >
                    AI Recommendation
                  </button>

                </div>

              </div>

            </div>

          </div>
        ))}
        </div>
    </div>
  );
}

export default EmployeeList;