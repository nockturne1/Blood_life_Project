import { useEffect, useState } from "react";
import Sidebar from "../../Components/Sidebar/Sidebar";
import StatCard from "../../Components/StatCard/StatCard";
import { getDonors, getRequests } from "../../api";
import Donors from "../Donors/Donors";
import Requests from "../Requests/Requests";

export default function AdminDashboard() {
  const [active, setActive] = useState("dashboard");

  const [donors, setDonors] = useState([]);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const d = await getDonors();
    const r = await getRequests();

    setDonors(d.data);
    setRequests(r.data);
  };

  return (
    <div className="flex bg-gray-100">
      {/* Sidebar */}
      <Sidebar active={active} setActive={setActive} />

      {/* Main */}
      <div className="flex-1 p-6">

        {/* DASHBOARD */}
        {active === "dashboard" && (
          <div>
            <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <StatCard title="Total Donors" value={donors.length} />
              <StatCard title="Blood Requests" value={requests.length} />
              <StatCard
                title="Pending Requests"
                value={requests.filter(r => r.status === "Pending").length}
              />
            </div>
          </div>
        )}

        {/* DONORS */}
        {active === "donors" && <Donors />}

        {/* REQUESTS */}
        {active === "requests" && <Requests />}
      </div>
    </div>
  );
}