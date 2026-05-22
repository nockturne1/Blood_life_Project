import { useEffect, useState } from "react";
import {
  getDonors,
  addDonor,
  updateDonor,
  deleteDonor,
} from "../../api";

export default function Donors() {
  const [donors, setDonors] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    bloodGroup: "",
    phone: "",
    city: "",
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await getDonors();
    setDonors(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await updateDonor(editId, form);
      setEditId(null);
    } else {
      await addDonor(form);
    }

    setForm({ name: "", bloodGroup: "", phone: "", city: "" });
    load();
  };

  const handleDelete = async (id) => {
    await deleteDonor(id);
    load();
  };

  const filtered = donors.filter((d) =>
    d.bloodGroup.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      <h1 className="text-2xl font-bold mb-4">Donors</h1>

      {/* SEARCH */}
      <input
        placeholder="Search by blood group..."
        className="border p-2 mb-4 w-full"
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* FORM */}
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-2 mb-6">
        <input name="name" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Name" className="border p-2"
        />

        <input name="bloodGroup" value={form.bloodGroup}
          onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })}
          placeholder="Blood" className="border p-2"
        />

        <input name="phone" value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder="Phone" className="border p-2"
        />

        <input name="city" value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
          placeholder="City" className="border p-2"
        />

        <button className="col-span-2 bg-red-600 text-white p-2 cursor-pointer">
          {editId ? "Update Donor" : "Add Donor"}
        </button>
      </form>

      {/* TABLE */}
      <table className="w-full bg-white shadow rounded">
        <thead className="bg-gray-200">
          <tr>
            <th>Name</th>
            <th>Blood</th>
            <th>Phone</th>
            <th>City</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((d) => (
            <tr key={d._id} className="text-center border-t">
              <td>{d.name}</td>
              <td className="font-bold text-red-600">{d.bloodGroup}</td>
              <td>{d.phone}</td>
              <td> {d.area}, {d.district}, {d.division}</td>

              <td className="space-x-2">
                <button
                  onClick={() => {
                    setForm(d);
                    setEditId(d._id);
                  }}
                  className="bg-blue-500 text-white px-2 cursor-pointer"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(d._id)}
                  className="bg-red-500 text-white px-2 cursor-pointer"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}