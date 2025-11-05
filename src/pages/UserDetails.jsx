import { useNavigate, useParams, Link } from "react-router-dom";
import { useUsers } from "../context/UsersContext";

export default function UserDetails() {
  const { users } = useUsers();
  const { id } = useParams();
  const navigate = useNavigate();
  const user = users.find(u => String(u.id) === String(id));

  if (!user) {
    return (
      <div className="container">
        <div className="card">
          <p>User not found.</p>
          <div className="space" />
          <button className="btn" onClick={()=>navigate(-1)}>Go Back</button>
        </div>
      </div>
    );
  }

  const addr = user.address || {};
  const geo = addr.geo || {};

  return (
    <div className="container">
      <div className="row" style={{justifyContent:"space-between", marginBottom:12}}>
        <h1 style={{margin:0}}>{user.name}</h1>
        <button className="btn" onClick={()=>navigate(-1)}>Back</button>
      </div>

      <div className="grid grid-2col">
        <div className="card">
          <h3 className="card-title">Contact</h3>
          <div className="kv"><b>Email:</b> {user.email || "—"}</div>
          <div className="kv"><b>Phone:</b> {user.phone || "—"}</div>
          <div className="kv"><b>Website:</b> {user.website || "—"}</div>
          <div className="kv"><b>Company:</b> {user.company?.name || "—"}</div>
        </div>

        <div className="card">
          <h3 className="card-title">Address & Geo</h3>
          <div className="kv">{addr.suite} {addr.street}</div>
          <div className="kv">{addr.city} {addr.zipcode}</div>
          <div className="kv"><b>Lat:</b> {geo.lat || "—"} <b>Lng:</b> {geo.lng || "—"}</div>
          {geo.lat && geo.lng && (
            <>
              <div className="space" />
              <a
                className="link"
                href={`https://maps.google.com/?q=${geo.lat},${geo.lng}`}
                target="_blank"
                rel="noreferrer"
              >View on Google Maps</a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
