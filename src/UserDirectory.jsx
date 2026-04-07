import { useState, useMemo } from "react";
import {
  SearchBar,
  FilterPanel,
  UserList,
  UserDetails,
  AddUserForm,
} from "./components";

const initialUsers = [
  {
    id: 1,
    name: "Prabhakar Singh",
    email: "prabhakarn056@gmail.com",
    role: "Admin",
    status: "Active",
    language: "Hindi",
  },
  {
    id: 2,
    name: "Rahul Sharma",
    email: "rahul@example.com",
    role: "Editor",
    status: "Inactive",
    language: "Hindi",
  },
  {
    id: 3,
    name: "Neha Verma",
    email: "neha@example.com",
    role: "Viewer",
    status: "Active",
    language: "English",
  },
];

export default function UserDirectory() {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      return (
        user.name.toLowerCase().includes(search.toLowerCase()) &&
        user.email.toLowerCase().includes(search.toLowerCase()) &&
        (role ? user.role === role : true) &&
        (status ? user.status === status : true)
      );
    });
  }, [users, search, role, status]);

  const addUser = (newUser) => {
    setUsers([...users, { ...newUser, id: Date.now() }]);
  };

  return (
    <div>
      <h2>User Directory</h2>

      <SearchBar setSearch={setSearch} />
      <FilterPanel setRole={setRole} setStatus={setStatus} />

      <UserList users={filteredUsers} onSelect={setSelectedUser} />

      {selectedUser && <UserDetails user={selectedUser} />}

      <AddUserForm addUser={addUser} />
    </div>
  );
}
