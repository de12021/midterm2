import { useState, useMemo } from "react";
import { useUsers } from "../context/UserContext";
import useDebounce from "../hooks/useDebounce";
import UserForm from "../components/UserForm/UserForm";
import UserCard from "../components/UserCard/UserCard";
import "./UsersPage.css";

function UsersPage() {
  const { users, loading, error } = useUsers();
  const [search, setSearch] = useState("");
  const debounced = useDebounce(search, 500);
  const filtered = useMemo(() => {
    if (!debounced) return users;
    return users.filter((u) =>
      (u.firstName + " " + u.lastName)
        .toLowerCase()
        .includes(debounced.toLowerCase())
    );
  }, [users, debounced]);

  return (
    <div className="users-page">
      <h1 className="users-page__title">Users</h1>
      <UserForm />
      <input
        className="users-page__search"
        placeholder="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p className="users-page__message">Loading...</p>}
      {error && <p className="users-page__message users-page__message--error">{error}</p>}

      {!loading && filtered.length === 0 && (
        <p className="users-page__message">No users found</p>
      )}

      <div className="users-page__list">
        {filtered.map((u) => (
          <UserCard key={u.id} user={u} />
        ))}
      </div>
    </div>
  );
}

export default UsersPage;