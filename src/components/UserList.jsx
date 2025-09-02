// src/components/UserList.jsx
import { useEffect, useState } from "react";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch users from API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch users");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Something went wrong");
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-gray-700">Loading users...</p>;
  if (error) return <p className="text-red-600">Error: {error}</p>;

  return (
    <ul className="w-full max-w-md space-y-4">
      {users.map((user) => (
        <li
          key={user.id}
          className="bg-white p-4 rounded shadow hover:bg-blue-50 transition"
        >
          <p className="font-semibold text-lg">{user.name}</p>
          <p className="text-sm text-gray-600">{user.email}</p>
          <p className="text-sm text-gray-500">{user.company.name}</p>
        </li>
      ))}
    </ul>
  );
}

export default UserList;
