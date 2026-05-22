import { useEffect, useState } from "react";
import axios from "axios";

export default function FindDonors() {
  const [donors, setDonors] = useState([]);
  const [requests, setRequests] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");
  const [bloodFilter, setBloodFilter] = useState("");

  // 🔥 LOAD DONORS + REQUESTS
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const donorRes = await axios.get("https://blood-life-project-server.onrender.com/api/donors");
      const requestRes = await axios.get("https://blood-life-project-server.onrender.com/api/requests");

      setDonors(donorRes.data);
      setRequests(requestRes.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  // 🔎 SEARCH
  const filteredDonors = donors.filter((donor) => {
  const text = searchText.toLowerCase();

  return (
    donor.bloodGroup.toLowerCase().includes(bloodFilter.toLowerCase()) &&
    (
      donor.division.toLowerCase().includes(text) ||
      donor.district.toLowerCase().includes(text) ||
      donor.area.toLowerCase().includes(text)
    )
  );
  });

  // 🧠 CHECK IF REQUEST ALREADY EXISTS
  const isRequested = (donorId) => {
    return requests.some(
      (r) => r.donorId === donorId && r.status === "Pending"
    );
  };

  // 🩸 REQUEST BLOOD
  const handleRequest = async (donor) => {
    try {
      await axios.post("https://blood-life-project-server.onrender.com/api/requests", {
        donorId: donor._id,
        name: donor.name,
        blood: donor.bloodGroup,
        Contact: donor.phone,
        location: donor.area || donor.district || donor.division || "N/A"
    });

      // refresh requests
      loadData();
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      {/* SEARCH */}
      <div className="max-w-4xl mx-auto mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* 🔎 LOCATION SEARCH */}
        <input
            type="text"
            placeholder="Search by area, district or city..."
            className="p-3 border rounded-lg"
             value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
        />

        <select
            className="p-3 border rounded-lg"
            onChange={(e) => setBloodFilter(e.target.value)}
        >
            <option value="">All Blood Groups</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
        </select>


        <button
            onClick={() => {
            setBloodFilter("");
            setSearchText("");
            }}
            className="bg-gray-200 hover:bg-gray-300 rounded-lg cursor-pointer"
        >
            Clear Filters
        </button>

    </div>

      {/* DONORS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {filteredDonors.map((donor) => {
          const requested = isRequested(donor._id);

          return (
            <div
              key={donor._id}
              className="bg-white p-5 rounded shadow"
            >

              <h2 className="font-bold text-lg">{donor.name}</h2>
              <p>🩸 {donor.bloodGroup}</p>
              <p>📞 {donor.phone}</p>
              <p>📍 {donor.area},{donor.district}.{donor.division}</p>

              {/* BUTTON LOGIC */}
              <button
                disabled={requested}
                onClick={() => handleRequest(donor)}
                className={`mt-4 w-full py-2 rounded text-white ${
                  requested
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-red-500 hover:bg-red-600"
                }`}
              >
                {requested ? "Requested" : "Request Blood"}
              </button>

            </div>
          );
        })}

      </div>
    </div>
  );
}