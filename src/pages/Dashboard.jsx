import { useMemo, useState } from "react";
import { useUsers } from "../context/UsersContext";
import UserCard from "../components/UserCard";
import CreateUserForm from "../components/CreateUserForm";

export default function Dashboard() {
  const { users, loading, error, addUser } = useUsers();
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const term = q.toLowerCase().trim();
    return users.filter(u => u.name.toLowerCase().includes(term));
  }, [users, q]);

  return (
    <div className="container">
      <div className="row" style={{justifyContent:"space-between", marginBottom:12}}>
        <h1 style={{margin:0}}>Users</h1>
        <span className="count">{filtered.length} shown</span>
      </div>

      <input className="input" placeholder="Search by name…" value={q} onChange={e=>setQ(e.target.value)} />
      <div className="space" />

      {loading && <div className="muted">Loading…</div>}
      {error && <div style={{color:"#dc2626"}}>{error}</div>}

      <div className="grid grid-2" style={{alignItems:"start"}}>
        <div>
          <div className="grid grid-3">
            {filtered.map(u => <UserCard key={u.id} user={u} />)}
          </div>
        </div>
        <CreateUserForm onCreate={addUser} />
      </div>
    </div>
  );
}
