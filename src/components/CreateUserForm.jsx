import { useState } from "react";

export default function CreateUserForm({ onCreate }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const valid = name.trim() && email.includes("@");

  function reset() { setName(""); setEmail(""); setPhone(""); setCompany(""); }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!valid) { setError("Enter a name and valid email."); return; }
    setError("");
    setSaving(true);
    onCreate({ name, email, phone, company: { name: company } }); // client-side only
    setSaving(false);
    reset();
  }

  return (
    <div className="card" style={{ position: "sticky", top: 20, alignSelf: "start" }}>
      <h2 className="card-title">Create New User</h2>
      <form onSubmit={handleSubmit}>
        <label className="muted">Name</label>
        <input className="input" value={name} onChange={e=>setName(e.target.value)} placeholder="Jane Doe" />

        <div className="space" />
        <label className="muted">Email</label>
        <input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="jane@acme.com" />

        <div className="space" />
        <label className="muted">Phone</label>
        <input className="input" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="(555) 123-4567" />

        <div className="space" />
        <label className="muted">Company</label>
        <input className="input" value={company} onChange={e=>setCompany(e.target.value)} placeholder="Acme Inc." />

        {error && (<><div className="space" /><div style={{color:"#dc2626", fontSize:14}}>{error}</div></>)}
        <div className="space" />
        <div className="row" style={{gap:8}}>
          <button className="btn" type="submit">{saving ? "Saving…" : "Add User"}</button>
         </div>
      </form>
    </div>
  );
}
