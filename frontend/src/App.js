import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";

function App() {
  return (
    <div className="container mt-4">
      <div className="text-center mb-4">
        <h1 className="fw-bold text-primary">
          AI Employee Analytics System
        </h1>

        <p className="text-muted">
          MERN + AI Powered Employee Management
        </p>
      </div>

      <div className="row">
        <div className="col-md-4">
          <EmployeeForm />
        </div>

        <div className="col-md-8">
          <EmployeeList />
        </div>
      </div>
    </div>
  );
}

export default App;
