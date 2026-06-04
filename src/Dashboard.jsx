import { useEffect, useState } from 'react';

const API = 'http://localhost:3000/api';

function Dashboard() {
  const [token, setToken] = useState(localStorage.getItem('adminToken') || '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [contacts, setContacts] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState('inbox');
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => { if (token) { fetchContacts(); fetchProjects(); } }, [token]);

  async function handleLogin() {
    if (email !== 'blaisengabo99@gmail.com' || password !== 'Sevenlife7.') {
      setError('🚫 Access denied!'); return;
    }
    setLoading(true);
    const res = await fetch(`${API}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) { setError(data.error); setLoading(false); return; }
    localStorage.setItem('adminToken', data.token);
    setToken(data.token);
    setLoading(false);
  }

  async function fetchContacts() {
    const res = await fetch(`${API}/contact`, { headers: { Authorization: `Bearer ${token}` } });
    const data = await res.json();
    setContacts(data.data || []);
  }

  async function fetchProjects() {
    const res = await fetch(`${API}/projects`);
    const data = await res.json();
    setProjects(data || []);
  }

  async function markRead(id) {
    await fetch(`${API}/contact/${id}/read`, { method: 'PATCH', headers: { Authorization: `Bearer ${token}` } });
    fetchContacts();
  }

  async function deleteMsg(id) {
    if (!confirm('Delete this message?')) return;
    await fetch(`${API}/contact/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
    if (selected?._id === id) setSelected(null);
    fetchContacts();
  }

  function logout() { localStorage.removeItem('adminToken'); setToken(''); setSelected(null); }

  const input = "w-full px-4 py-3 bg-[#1e2a38] border border-[#2d3e50] rounded text-white mb-4 focus:outline-none focus:border-cyan-400";

  if (!token) return (
    <div className="min-h-screen bg-[#1e2a38] flex items-center justify-center px-4">
      <div className="bg-[#243342] p-10 rounded-xl w-full max-w-md">
        <h2 className="text-white text-3xl font-bold mb-2 text-center">Admin <span className="text-cyan-400">Login</span></h2>
        <p className="text-gray-400 text-center mb-6">Access your dashboard</p>
        {error && <p className="text-red-400 text-sm mb-4 text-center">{error}</p>}
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className={input} />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleLogin()} className={input} />
        <button onClick={handleLogin} disabled={loading} className="w-full py-3 bg-cyan-400 text-[#1e2a38] font-bold rounded hover:bg-cyan-300 transition disabled:opacity-50">
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </div>
    </div>
  );

  const list = contacts.filter(c => tab === 'all' || !c.read);

  return (
    <div className="min-h-screen bg-[#1e2a38] text-white">

      {/* Header */}
      <div className="bg-[#243342] px-8 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">👋 <span className="text-cyan-400">Ngabo Blaise</span></h1>
        <div className="flex gap-4">
          <a href="/" className="text-gray-400 hover:text-cyan-400 text-sm">← Portfolio</a>
          <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded text-sm hover:bg-red-400">Logout</button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6 px-8 py-6">
        {[['Total', contacts.length], ['Unread', contacts.filter(c => !c.read).length], ['Projects', projects.length]].map(([label, val]) => (
          <div key={label} className="bg-[#243342] rounded-xl p-6 text-center">
            <h3 className="text-4xl font-bold text-cyan-400">{val}</h3>
            <p className="text-gray-400 mt-2">{label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="px-8">
        <div className="flex gap-4 mb-6">
          {[['inbox', `📬 Inbox (${contacts.filter(c => !c.read).length})`], ['all', `📋 All (${contacts.length})`]].map(([t, label]) => (
            <button key={t} onClick={() => setTab(t)} className={`px-6 py-2 rounded font-semibold transition ${tab === t ? 'bg-cyan-400 text-[#1e2a38]' : 'bg-[#243342] text-white'}`}>{label}</button>
          ))}
        </div>

        <div className="flex gap-6 flex-col lg:flex-row pb-10">

          {/* List */}
          <div className="flex-1 space-y-4">
            {list.length === 0 && (
              <div className="text-center text-gray-400 py-20">
                <p className="text-5xl mb-4">📭</p>
                <p className="text-xl">No messages yet!</p>
              </div>
            )}
            {list.map(c => (
              <div key={c._id} onClick={() => { setSelected(c); markRead(c._id); }}
                className={`bg-[#243342] rounded-xl p-5 border-l-4 cursor-pointer hover:border-cyan-400 transition ${selected?._id === c._id ? 'border-cyan-400 ring-1 ring-cyan-400' : c.read ? 'border-gray-600' : 'border-cyan-400'}`}>
                <div className="flex justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold">{c.name}</h3>
                      {!c.read && <span className="bg-cyan-400 text-[#1e2a38] text-xs px-2 py-0.5 rounded font-bold">NEW</span>}
                    </div>
                    <p className="text-cyan-400 text-sm">{c.email}</p>
                    <p className="text-gray-400 text-sm truncate">{c.message}</p>
                    <p className="text-gray-500 text-xs mt-1">{new Date(c.createdAt).toLocaleString()}</p>
                  </div>
                  <button onClick={e => { e.stopPropagation(); deleteMsg(c._id); }} className="bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-400">🗑️</button>
                </div>
              </div>
            ))}
          </div>

          {/* Detail */}
          {selected && (
            <div className="lg:w-96 bg-[#243342] rounded-xl p-6 flex flex-col gap-4 sticky top-4 h-fit">
              <div className="border-b border-gray-600 pb-4">
                <h3 className="font-bold text-lg text-cyan-400">{selected.name}</h3>
                <p className="text-gray-400 text-sm">{selected.email}</p>
                {selected.subject && <p className="text-gray-500 text-sm">📌 {selected.subject}</p>}
              </div>
              <div className="bg-[#1e2a38] rounded-xl p-4">
                <p className="text-xs text-gray-500 mb-2">Message:</p>
                <p className="text-gray-300 leading-relaxed">{selected.message}</p>
              </div>
              <a href={`https://mail.google.com/mail/?view=cm&to=${selected.email}&su=Re: ${selected.subject || 'Your message'}`}
                target="_blank" rel="noreferrer"
                className="w-full py-3 bg-cyan-400 text-[#1e2a38] font-bold rounded hover:bg-cyan-300 transition text-center">
                📧 Reply via Gmail
              </a>
              <button onClick={() => deleteMsg(selected._id)} className="w-full py-3 bg-red-500 text-white font-bold rounded hover:bg-red-400 transition">
                🗑️ Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;