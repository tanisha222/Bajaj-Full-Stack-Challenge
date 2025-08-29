import { useState } from "react";
import axios from "axios";

export default function App() {
  const [formData, setFormData] = useState({
    full_name: "",
    dob: "",
    email: "",
    roll_number: "",
    data: "",
  });

  const [apiResponse, setApiResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_URL = "http://localhost:3000/bfhl"; // backend

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setApiResponse(null);

    const dataArray = formData.data.split(",").map((item) => item.trim());

    const payload = {
      full_name: formData.full_name,
      dob: formData.dob.replace(/-/g, ""), // yyyy-mm-dd → yyyymmdd
      email: formData.email,
      roll_number: formData.roll_number,
      data: dataArray,
    };

    try {
      const res = await axios.post(API_URL, payload);
      setApiResponse(res.data);
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  const renderSection = (title, data) => (
    <div className="bg-gray-800 p-4 rounded-lg shadow">
      <h3 className="text-sm font-semibold text-cyan-400 mb-2">{title}</h3>
      <pre className="text-white text-xs whitespace-pre-wrap break-all">
        {Array.isArray(data) ? `[ ${data.join(", ")} ]` : String(data)}
      </pre>
    </div>
  );

  return (
    <div className="bg-gray-900 min-h-screen text-white font-sans p-6 flex flex-col items-center">
      <div className="w-full max-w-4xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-cyan-400">Bajaj Full Stack Challenge</h1>
        </header>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-gray-800 p-6 rounded-xl shadow-lg grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
        >
          <input
            type="text"
            name="full_name"
            placeholder="Full Name (e.g., john_doe)"
            value={formData.full_name}
            onChange={handleInputChange}
            className="bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
            required
          />
          <input
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleInputChange}
            className="bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleInputChange}
            className="bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
            required
          />
          <input
            type="text"
            name="roll_number"
            placeholder="Roll Number"
            value={formData.roll_number}
            onChange={handleInputChange}
            className="bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
            required
          />
          <textarea
            name="data"
            placeholder="Enter data array, separated by commas (e.g., a, 1, 334, 4, R, $)"
            value={formData.data}
            onChange={handleInputChange}
            className="md:col-span-2 bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-2 focus:ring-cyan-500 focus:outline-none h-24"
            required
          />
          <div className="md:col-span-2 text-center">
            <button
              type="submit"
              disabled={loading}
              className="bg-cyan-600 hover:bg-cyan-700 disabled:bg-gray-500 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300"
            >
              {loading ? "Processing..." : "Submit to API"}
            </button>
          </div>
        </form>

        {/* Error */}
        {error && (
          <div className="bg-red-900 border border-red-700 text-red-200 p-4 rounded-lg text-center mb-6">
            Error: {error}
          </div>
        )}

        {/* API Response */}
        {apiResponse && (
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-center mb-6 text-cyan-400">
              API Response
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {renderSection("Success Status", apiResponse.is_success)}
              {renderSection("User ID", apiResponse.user_id)}
              {renderSection("Email", apiResponse.email)}
              {renderSection("Roll Number", apiResponse.roll_number)}
              {renderSection("Sum of Numbers", apiResponse.sum)}
              {renderSection("Concatenated String", apiResponse.concat_string)}
              {renderSection("Odd Numbers", apiResponse.odd_numbers)}
              {renderSection("Even Numbers", apiResponse.even_numbers)}
              {renderSection("Alphabets", apiResponse.alphabets)}
              {renderSection("Special Characters", apiResponse.special_characters)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
