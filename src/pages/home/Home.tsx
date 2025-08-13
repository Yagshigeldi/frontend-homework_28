import axios from "axios";
import { memo, useEffect, useState, type FormEvent } from "react";

const BASE_URL = "https://689c6fad58a27b18087e29b7.mockapi.io";

const Home = () => {
  const [data, setData] = useState<any>(null);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [salary, setSalary] = useState("");
  const [phone, setPhone] = useState("");
  const [reload, setReload] = useState(true);
  const [editingItem, setEditingItem] = useState<any>(null);

  useEffect(() => {
    axios.get(`${BASE_URL}/teacher`).then((res) => setData(res.data));
  }, [reload]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newTeacher = { name, age, salary, phone };
    if (editingItem) {
      axios
        .put(`${BASE_URL}/teacher/${editingItem.id}`, newTeacher)
        .then(() => {
          setReload((p) => !p);
          setEditingItem(null);
          setName("");
          setAge("");
          setSalary("");
          setPhone("");
        });
    } else {
      axios.post(`${BASE_URL}/teacher`, newTeacher).then(() => {
        setReload((p) => !p);
        setName("");
        setAge("");
        setSalary("");
        setPhone("");
      });
    }
  };

  const handleDelete = (id: string) => {
    axios.delete(`${BASE_URL}/teacher/${id}`).then(() => {
      setReload((p) => !p);
    });
  };

  const handleUpdate = (item: any) => {
    setName(item.name);
    setAge(item.age);
    setSalary(item.salary);
    setPhone(item.phone);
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
          <label className="block mb-1 text-xl font-bold">Age</label>
          <input
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="w-full border border-gray-300 rounded-lg text-xl px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
            type="number"
            placeholder="Enter your age..."
            required
          />
        </div>

        <div className="flex-1 min-w-[200px]">
          <label className="block mb-1 text-xl font-bold">
            Salary
          </label>
          <input
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            className="w-full border border-gray-300 rounded-lg text-xl px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
            type="number"
            placeholder="Enter your salary..."
            required
          />
        </div>

        <div className="flex-1 min-w-[200px]">
          <label className="block mb-1 text-xl font-bold">
            Phone
          </label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border border-gray-300 rounded-lg text-xl px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
            type="text"
            placeholder="Enter your phone..."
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
              <p className="text-gray-700 text-base">{item.age}</p>
              <p className="text-gray-700 text-base">{item.salary}</p>
              <p className="text-gray-500 text-sm mt-1">{item.phone}</p>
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

export default memo(Home);
