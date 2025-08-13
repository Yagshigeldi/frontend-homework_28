import axios from "axios";
import { memo, useEffect, useState, type FormEvent } from "react";

const BASE_URL = "https://689c6fad58a27b18087e29b7.mockapi.io";

const Student = () => {
  const [data, setData] = useState<any>(null);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [reload, setReload] = useState(true);
  const [editingItem, setEditingItem] = useState<any>(null);

  useEffect(() => {
    axios.get(`${BASE_URL}/student`).then((res) => setData(res.data));
  }, [reload]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newStudent = { name, address, email, birthdate };
    if (editingItem) {
      axios
        .put(`${BASE_URL}/student/${editingItem.id}`, newStudent)
        .then(() => {
          setReload((p) => !p);
          setEditingItem(null);
          setName("");
          setAddress("");
          setEmail("");
          setBirthdate("");
        });
    } else {
      axios.post(`${BASE_URL}/student`, newStudent).then(() => {
        setReload((p) => !p);
        setName("");
        setAddress("");
        setEmail("");
        setBirthdate("");
      });
    }
  };

  const handleDelete = (id: string) => {
    axios.delete(`${BASE_URL}/student/${id}`).then(() => {
      setReload((p) => !p);
    });
  };

  const handleUpdate = (item: any) => {
    setName(item.name);
    setAddress(item.address);
    setEmail(item.email);
    setBirthdate(item.birthdate);
    setEditingItem(item);
  };

  return (
    <div className="container mx-auto py-8">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-6 flex flex-wrap gap-4 items-end mb-10"
      >
        <div className="flex-1 min-w-[200px]">
          <label className="block mb-1 text-xl font-bold">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 rounded-lg text-xl px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
            type="text"
            placeholder="Enter your name..."
            required
          />
        </div>

        <div className="flex-1 min-w-[200px]">
          <label className="block mb-1 text-xl font-bold">
            Address
          </label>
          <input
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full border border-gray-300 rounded-lg text-xl px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
            type="text"
            placeholder="Enter your address..."
            required
          />
        </div>

        <div className="flex-1 min-w-[200px]">
          <label className="block mb-1 text-xl font-bold">
            Email
          </label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-lg text-xl px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
            type="email"
            placeholder="Enter your email..."
            required
          />
        </div>

        <div className="flex-1 min-w-[200px]">
          <label className="block mb-1 text-xl font-bold">
            Birthdate
          </label>
          <input
            value={birthdate}
            onChange={(e) => setBirthdate(e.target.value)}
            className="w-full border border-gray-300 rounded-lg text-xl px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
            type="date"
            required
          />
        </div>

        <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold text-xl px-8 py-2 rounded-lg transition cursor-pointer">
          {editingItem ? "Update" : "Submit"}
        </button>
      </form>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {data?.map((item: any) => (
          <div
            key={item.id}
            className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-56 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-bold mb-1">{item.name}</h3>
              <p className="text-gray-700 text-base">{item.address}</p>
              <p className="text-gray-700 text-base">{item.email}</p>
              <p className="text-gray-500 text-sm mt-1">{item.birthdate}</p>
              <div className="mt-5 flex gap-3">
                <button
                  onClick={() => handleDelete(item.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-base font-medium"
                >
                  Delete
                </button>
                <button
                  onClick={() => handleUpdate(item)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg text-base font-medium"
                >
                  Update
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default memo(Student);
