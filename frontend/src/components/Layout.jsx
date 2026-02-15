import { useNavigate } from "react-router-dom";

function Layout({ children, title }) {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <div className="w-64 bg-indigo-700 text-white p-6">
        <h2 className="text-xl font-bold mb-8">HRMS</h2>

        <p className="mb-4">Role: 
          <span className="ml-2 bg-white text-indigo-700 px-2 py-1 rounded text-sm font-semibold">
            {role}
          </span>
        </p>

        <button
          onClick={handleLogout}
          className="mt-6 bg-red-500 hover:bg-red-600 px-4 py-2 rounded w-full"
        >
          Logout
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 p-10">
        <h1 className="text-3xl font-bold mb-6">{title}</h1>
        {children}
      </div>

    </div>
  );
}

export default Layout;
