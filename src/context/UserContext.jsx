import { createContext, useContext, useEffect, useState } from "react";
import useFetch from "../hooks/useFetch";

const UserContext = createContext();

export function UserProvider({ children }) {
  const { data, loading, error } = useFetch("https://dummyjson.com/users");
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setUsers(data);
  }, [data]);

  const addUser = (user) => {
    setUsers((prev) => [user, ...prev]);
  };

  return (
    <UserContext.Provider value={{ users, loading, error, addUser }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUsers = () => useContext(UserContext);