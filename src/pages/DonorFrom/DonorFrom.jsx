import { useState } from "react";
import axios from "axios";

const BASE_URL = "https://blood-life-project-server.onrender.com/api";

const DonorForm = () => {
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    bloodGroup: "",
    division: "",
    district: "",
    area: "",
    lastDonationDate: "",
    available: true,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`${BASE_URL}/donors`, form);

      alert("Donor added successfully!");

      setForm({
        name: "",
        age: "",
        gender: "",
        phone: "",
        bloodGroup: "",
        division: "",
        district: "",
        area: "",
        lastDonationDate: "",
        available: true,
      });

    } catch (error) {
      console.log(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form onSubmit={handleSubmit} className="bg-white w-full max-w-2xl p-6 rounded-2xl shadow-lg space-y-4">

        <h2 className="text-2xl font-bold text-red-600 text-center">
          Donor Registration Form
        </h2>

        <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} className="w-full p-3 border rounded-lg" required />

        <div className="grid grid-cols-2 gap-4">
          <input name="age" placeholder="Age" value={form.age} onChange={handleChange} className="p-3 border rounded-lg" />
          <select name="gender" value={form.gender} onChange={handleChange} className="p-3 border rounded-lg">
            <option value="">Gender</option>
            <option>Male</option>
            <option>Female</option>
          </select>
        </div>

        <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} className="w-full p-3 border rounded-lg" required />

        <select name="bloodGroup" value={form.bloodGroup} onChange={handleChange} className="w-full p-3 border rounded-lg">
          <option value="">Select Blood Group</option>
          <option>A+</option><option>A-</option>
          <option>B+</option><option>B-</option>
          <option>AB+</option><option>AB-</option>
          <option>O+</option><option>O-</option>
        </select>

        <div className="grid grid-cols-3 gap-3">
          <input name="division" placeholder="Division" value={form.division} onChange={handleChange} className="p-3 border rounded-lg" />
          <input name="district" placeholder="District" value={form.district} onChange={handleChange} className="p-3 border rounded-lg" />
          <input name="area" placeholder="Area" value={form.area} onChange={handleChange} className="p-3 border rounded-lg" />
        </div>

        <input type="date" name="lastDonationDate" value={form.lastDonationDate} onChange={handleChange} className="w-full p-3 border rounded-lg" />

        <div className="flex items-center gap-2">
          <input type="checkbox" checked={form.available} onChange={() => setForm({ ...form, available: !form.available })} />
          <label>Available for donation</label>
        </div>

        <button className="w-full bg-red-600 text-white p-3 rounded-lg cursor-pointer">
          Submit Donor
        </button>

      </form>
    </div>
  );
};

export default DonorForm;