import React, { useEffect, useState } from "react";

async function apiPatch(id, body) {
  const res = await fetch(`/api/listings/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error('update failed');
  return res.json();
}

async function apiDelete(id) {
  const res = await fetch(`/api/listings/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('delete failed');
  return res.json();
}

export default function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: "", expiresAt: "" });
  const [busy, setBusy] = useState(false);
  const load = async () => {
    const res = await fetch("/api/listings");
    setItems(await res.json());
  };
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.expiresAt) return alert("title & expiresAt required");
    setBusy(true);
    try {
      const res = await fetch("/api/listings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("create failed");
      setForm({ title: "", expiresAt: "" });
      await load();
    } catch (e) { alert(e.message); }
    setBusy(false);
  };

  return (
    <div style={{maxWidth: 700, margin: "20px auto", fontFamily: "sans-serif"}}>
      <h2>Food Waste – Listings</h2>

      <form onSubmit={submit} style={{display: "grid", gap: 8, marginBottom: 16}}>
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e)=>setForm({...form, title:e.target.value})}
        />
        <label>Expires At (local)</label>
        <input
          type="datetime-local"
          value={form.expiresAt}
          onChange={(e)=>setForm({...form, expiresAt:e.target.value})}
        />
        <button disabled={busy}>{busy ? "Saving..." : "Create listing"}</button>
      </form>

      <ul style={{listStyle:"none", padding:0}}>
        {items.map(it => (
          <li key={it._id} style={{border:"1px solid #ddd", borderRadius:8, padding:10, marginBottom:10}}>
  <div style={{fontWeight:600}}>{it.title}</div>
  <div>Expires: {new Date(it.expiresAt).toLocaleString()}</div>
  <div>Status: {it.status}</div>

  <div style={{marginTop:8, display:'flex', gap:8}}>
    <button
      onClick={async () => {
        await apiPatch(it._id, { status: 'CLOSED' });
        await load();  // refresh list
      }}
      disabled={it.status !== 'OPEN'}
    >
      Mark Closed
    </button>

    <button
      onClick={async () => {
        if (window.confirm('Delete this listing?')) {
          await apiDelete(it._id);
          await load();
        }
      }}
    >
      Delete
    </button>
  </div>
</li>

        ))}
        {items.length === 0 && <div>No listings yet.</div>}
      </ul>
    </div>
  );
}