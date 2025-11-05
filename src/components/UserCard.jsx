import { Link } from "react-router-dom";

export default function UserCard({ user }) {
  return (
    <div className="card">
      <div className="row" style={{justifyContent:"space-between"}}>
        <div>
          <h3 className="card-title">{user.name}</h3>
          <div className="muted">{user.company?.name || "—"}</div>
        </div>
        <Link className="link" to={`/users/${user.id}`}>Details</Link>
      </div>
      <div className="space" />
      <div className="kv"><b>Email:</b> {user.email}</div>
      <div className="kv"><b>Phone:</b> {user.phone}</div>
    </div>
  );
}
