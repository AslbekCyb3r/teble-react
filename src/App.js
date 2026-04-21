import { useState } from "react";

export default function App() {
  const [open, setOpen] = useState(false);
  const [books, setBooks] = useState([]);

  const addBook = (newBook) => {
    setBooks([...books, { ...newBook, id: Date.now() }]);
    setOpen(false);
  };

  return (
    <div className="p-10">

      {/* HEADER */}
      <div className="w-full max-w-[800px] border-2 flex items-center justify-between px-4 py-2 rounded-xl shadow-md mb-6">
        <h1 className="text-lg font-bold">Books Table</h1>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg"
        >
          Add
        </button>
      </div>

      {/* TABLE */}
      <table className="w-full max-w-[800px] border border-gray-300 rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Author</th>
          </tr>
        </thead>

        <tbody>
          {books.map((item) => (
            <tr key={item.id} className="text-center">
              <td className="border p-2">
                <img
                  src={item.img}
                  alt=""
                  className="w-[60px] h-[60px] object-cover mx-auto rounded"
                />
              </td>
              <td className="border p-2">{item.name}</td>
    
            </tr>
          ))}
        </tbody>
      </table>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <ModalContent close={() => setOpen(false)} addBook={addBook} />
        </div>
      )}
    </div>
  );
}

function ModalContent({ close, addBook }) {
  const [form, setForm] = useState({
    name: "",
    author: "",
    description: "",
    img: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addBook(form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl w-[400px]"
    >
      <h2 className="text-xl mb-4">Add table</h2>

      <input
        type="text"
        name="name"
        placeholder="Name"
        onChange={handleChange}
        className="border w-full mb-3 p-2 rounded"
      />

      <input className="border mb-3 p-2 rounded"
        type="checkbox" />





      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={close}
          className="px-4 py-2 border rounded"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Save
        </button>
      </div>
    </form>
  );
}