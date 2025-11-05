import { createContext, useContext, useEffect, useMemo, useState } from "react";
import localUsers from "../data/users.json";

// 1️⃣ Create the context
const UsersContext = createContext();

// 2️⃣ Custom hook to access the context
export const useUsers = () => useContext(UsersContext);

// 3️⃣ Provider component
export default function UsersProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        setLoading(true);
        if (!ignore) {
          // Load from local JSON
          setUsers(localUsers);
        }
      } catch (e) {
        if (!ignore) setError("Failed to fetch users");
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, []);

  const addUser = (u) => {
    const nextId = users.length ? Math.max(...users.map((x) => x.id)) + 1 : 1;
    setUsers((prev) => [{ id: nextId, ...u }, ...prev]);
  };

  const value = useMemo(
    () => ({ users, loading, error, addUser }),
    [users, loading, error]
  );

  return (
    <UsersContext.Provider value={value}>
      {children}
    </UsersContext.Provider>
  );
}
