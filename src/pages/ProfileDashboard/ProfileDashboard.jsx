import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthProvider";
import { useEffect } from "react";

export default function ProfileDashboard() {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState("donations");
  useEffect(() => {
    document.title = "UserDashboard | Blood Bank";
  }, []);

  // 🔥 Dummy Data (replace with Firebase later)
  const donationHistory = [
    {
      id: 1,
      date: "2025-01-10",
      hospital: "City Blood Bank",
      bloodGroup: "A+",
      status: "Completed",
    },
    {
      id: 2,
      date: "2024-10-05",
      hospital: "Red Crescent Center",
      bloodGroup: "A+",
      status: "Completed",
    },
  ];

  const requestStatus = [
    {
      id: 1,
      date: "2025-02-12",
      hospital: "Dhaka Medical College",
      bloodGroup: "A+",
      status: "Pending",
    },
    {
      id: 2,
      date: "2024-12-20",
      hospital: "City Hospital",
      bloodGroup: "A+",
      status: "Approved",
    },
  ];

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-lg">Please login first</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">

      {/* 👤 USER CARD */}
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow p-6 mb-6">
        <h1 className="text-2xl font-bold text-red-600">
          {user.displayName || user.email.split("@")[0]}
        </h1>
        <p className="text-gray-500">{user.email}</p>

        <div className="mt-4 flex gap-3">
          <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-sm">
            Blood Donor
          </span>
          <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
            Verified User
          </span>
        </div>
      </div>

      {/* 📊 TABS */}
      <div className="max-w-5xl mx-auto flex gap-4 mb-6">
        <button
          onClick={() => setActiveTab("donations")}
          className={`px-4 py-2 rounded-lg ${
            activeTab === "donations"
              ? "bg-red-600 text-white"
              : "bg-white"
          }`}
        >
          Donation History
        </button>

        <button
          onClick={() => setActiveTab("requests")}
          className={`px-4 py-2 rounded-lg ${
            activeTab === "requests"
              ? "bg-red-600 text-white"
              : "bg-white"
          }`}
        >
          Request Status
        </button>
      </div>

      {/* 📌 CONTENT */}
      <div className="max-w-5xl mx-auto">

        {/* 🩸 DONATION TIMELINE */}
        {activeTab === "donations" && (
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-semibold text-red-600 mb-4">
              Donation Timeline
            </h2>

            {donationHistory.length === 0 ? (
              <p className="text-gray-500">No donation history yet</p>
            ) : (
              <div className="relative border-l-2 border-red-200 pl-6 space-y-6">

                {donationHistory.map((item) => (
                  <div key={item.id} className="relative">

                    {/* DOT */}
                    <div className="absolute -left-[10px] top-2 w-4 h-4 bg-red-600 rounded-full"></div>

                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="font-semibold">{item.hospital}</p>
                      <p className="text-sm text-gray-500">
                        {item.date}
                      </p>

                      <div className="flex justify-between mt-2">
                        <span className="text-sm">
                          Blood: <b>{item.bloodGroup}</b>
                        </span>

                        <span className="text-green-600 text-sm font-medium">
                          {item.status}
                        </span>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 📦 REQUESTS */}
        {activeTab === "requests" && (
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-semibold text-red-600 mb-4">
              Request Status
            </h2>

            {requestStatus.length === 0 ? (
              <p className="text-gray-500">No requests yet</p>
            ) : (
              <div className="grid gap-4">

                {requestStatus.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 bg-gray-50 rounded-lg border"
                  >
                    <p className="font-semibold">{item.hospital}</p>
                    <p className="text-sm text-gray-500">{item.date}</p>

                    <div className="flex justify-between mt-2">
                      <span className="text-sm">
                        Blood: <b>{item.bloodGroup}</b>
                      </span>

                      <span
                        className={`text-sm font-medium ${
                          item.status === "Approved"
                            ? "text-green-600"
                            : item.status === "Pending"
                            ? "text-yellow-600"
                            : "text-red-600"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}

              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}