import { useEffect, useState } from "react";
import API from "../api/axios";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    API.get(`employees/?search=${search}`)
      .then((res) => setEmployees(res.data.results))
      .catch((err) => console.log(err));
  }, [search]);

  return (
    <div>
      <h2>Employees</h2>

      <input
        placeholder="Search..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {employees.map((emp) => (
        <div key={emp.id}>
          <p>Username: {emp.user}</p>
          <p>Department: {emp.department}</p>
          <p>Designation: {emp.designation}</p>
        </div>
      ))}
    </div>
  );
}

export default Employees;
