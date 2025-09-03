import { useState } from "react";
import { useAuth } from "../AuthContext";

export default function RegisterTeacher() {
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    password: "",
    universityName: "",
    gender: "male",
    yearJoined: new Date().getFullYear(),
    department: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { registerTeacher } = useAuth();

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === "number" ? Number(value) : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Clear previous errors

    // Simple client-side validation
    const { email, firstName, lastName, password, universityName, department } = formData;
    if (!email || !firstName || !lastName || !password || !universityName || !department) {
      setError("Please fill out all required fields.");
      return;
    }

    setLoading(true);
    try {
      await registerTeacher(formData);
      alert("Registration successful! You can now log in.");
    } catch (e) {
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 p-4">
      <div className="card w-96 bg-base-100 shadow-xl p-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <h1 className="text-3xl font-bold text-center mb-6">Register Teacher</h1>

          {error && (
            <div className="alert alert-error">
              <span>{error}</span>
            </div>
          )}

          <div className="form-control">
            <label className="label"><span className="label-text">Email</span></label>
            <input type="email" name="email" placeholder="email@example.com" className="input input-bordered w-full" value={formData.email} onChange={handleChange} />
          </div>

          <div className="form-control">
            <label className="label"><span className="label-text">First Name</span></label>
            <input type="text" name="firstName" placeholder="First Name" className="input input-bordered w-full" value={formData.firstName} onChange={handleChange} />
          </div>

          <div className="form-control">
            <label className="label"><span className="label-text">Last Name</span></label>
            <input type="text" name="lastName" placeholder="Last Name" className="input input-bordered w-full" value={formData.lastName} onChange={handleChange} />
          </div>

          <div className="form-control">
            <label className="label"><span className="label-text">Password</span></label>
            <input type="password" name="password" placeholder="Password" className="input input-bordered w-full" value={formData.password} onChange={handleChange} />
          </div>

          <div className="form-control">
            <label className="label"><span className="label-text">University Name</span></label>
            <input type="text" name="universityName" placeholder="University Name" className="input input-bordered w-full" value={formData.universityName} onChange={handleChange} />
          </div>

          <div className="form-control">
            <label className="label"><span className="label-text">Department</span></label>
            <input type="text" name="department" placeholder="Department" className="input input-bordered w-full" value={formData.department} onChange={handleChange} />
          </div>

          <div className="form-control">
            <label className="label"><span className="label-text">Gender</span></label>
            <select name="gender" className="input input-bordered w-full" value={formData.gender} onChange={handleChange}>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-control">
            <label className="label"><span className="label-text">Year Joined</span></label>
            <input type="number" name="yearJoined" placeholder="Year Joined" className="input input-bordered w-full" value={formData.yearJoined} onChange={handleChange} />
          </div>

          <div className="form-control mt-6">
            <button className="btn btn-primary w-full" type="submit" disabled={loading}>
              {loading ? (
                <>
                  <span className="loading loading-spinner"></span>
                  <span>Creating account...</span>
                </>
              ) : (
                "Create Account"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}