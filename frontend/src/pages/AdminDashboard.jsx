import Layout from "../components/Layout";

function AdminDashboard() {
  return (
    <Layout title="Admin Dashboard">
      <div className="bg-white p-6 rounded-xl shadow">
        <p>Total Employees: 120</p>
        <p>Total Departments: 8</p>
      </div>
    </Layout>
  );
}

export default AdminDashboard;
