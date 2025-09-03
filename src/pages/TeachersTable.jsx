import { useEffect, useState } from "react";
import { FaMale, FaFemale } from "react-icons/fa";
import api from "../api";
import Table from "../components/Table";

// Utility function to render gender icons
const renderGenderIcon = (gender) => {
  if (gender === "male") {
    return <FaMale className="text-blue-500" />;
  }
  if (gender === "female") {
    return <FaFemale className="text-pink-500" />;
  }
  return null; // For "other" or undefined genders
};

export default function TeachersTable() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const response = await api.get("/teachers");
        setTimeout(() => {
          setRows(response.data.data);
          setLoading(false);
        }, 500); 
      } catch (e) {
        if (e.response && e.response.status === 401) {
          setError("Authentication required. Please log in to view this content.");
        } else {
          setError("Failed to load teachers. Please try again later.");
        }
        setLoading(false);
      }
    };
    fetchTeachers();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 transition-all duration-500 ease-in-out">
        <span className="loading loading-spinner text-primary loading-lg animate-pulse"></span>
        <p className="mt-4 text-gray-600 dark:text-gray-300">Loading teacher data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4 transition-all duration-500 ease-in-out">
        <div className="alert alert-error max-w-lg shadow-lg">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="stroke-current shrink-0 h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span className="text-lg font-medium">{error}</span>
        </div>
      </div>
    );
  }

  // Define the columns and include the custom icon renderer
  const columns = [
    { name: "email", label: "Email" },
    { name: "first_name", label: "First Name" },
    { name: "last_name", label: "Last Name" },
    { name: "university_name", label: "University Name" },
    { name: "gender", label: "Gender", renderer: (row) => renderGenderIcon(row.gender) },
    { name: "year_joined", label: "Year Joined" },
    { name: "department", label: "Department" },
  ];

  return (
    <div className="p-4 transition-all duration-500 ease-in-out">
      <h1 className="text-2xl font-bold mb-4">Teachers</h1>
      <div className="overflow-x-auto rounded-lg shadow-lg">
        <Table columns={columns} rows={rows} />
      </div>
    </div>
  );
}