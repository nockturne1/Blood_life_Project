import { useEffect, useState } from "react";
import { getRequests, updateRequest } from "../../api";

export default function Requests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await getRequests();
    setRequests(res.data);
  };

  const approve = async (id) => {
    await updateRequest(id, { status: "Approved" });
    load();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Requests</h1>

      <table className="w-full bg-white shadow">
        <thead className="bg-gray-200">
          <tr>
            <th>Name</th>
            <th>Blood</th>
            <th>Location</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {requests.map((r) => (
            <tr key={r._id} className="text-center border-t">
              <td>{r.name}</td>
              <td className="text-red-600 font-bold">{r.blood}</td>
              <td>{r.location}</td>
              <td>{r.status}</td>

              <td>
                {r.status === "Pending" && (
                  <button
                    onClick={() => approve(r._id)}
                    className="bg-green-500 text-white px-2"
                  >
                    Approve
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}