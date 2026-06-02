import React, { useEffect, useState } from 'react';

const API_URL = 'http://localhost:3000/api';

function Dashboard() {
  const [token, setToken] = useState(
    localStorage.getItem('adminToken') || ''
  );

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [contacts, setContacts] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('inbox');
  const [error, setError] = useState('');

  useEffect(() => {
    if (token) {
      fetchContacts();
      fetchProjects();
    }
  }, [token]);

  async function handleLogin() {
    try {
      setLoading(true);
      if (email !== 'ngaboblaise99@gmail.com') {
  setError('Access denied!');
  setLoading(false);
  return;
}

      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Login failed');
      }

      localStorage.setItem('adminToken', data.token);
      setToken(data.token);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function fetchContacts() {
    try {
      const res = await fetch(`${API_URL}/contact`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      setContacts(data.data || []);
    } catch (err) {
      console.error(err);
    }
  }

  async function fetchProjects() {
    try {
      const res = await fetch(`${API_URL}/projects`);
      const data = await res.json();

      setProjects(data || []);
    } catch (err) {
      console.error(err);
    }
  }

  async function markAsRead(id) {
    try {
      await fetch(`${API_URL}/contact/${id}/read`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchContacts();
    } catch (err) {
      console.error(err);
    }
  }

  async function deleteContact(id) {
    try {
      const confirmDelete = window.confirm(
        'Delete this message?'
      );

      if (!confirmDelete) return;

      await fetch(`${API_URL}/contact/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchContacts();
    } catch (err) {
      console.error(err);
    }
  }

  function handleLogout() {
    localStorage.removeItem('adminToken');
    setToken('');
  }

  if (!token) {
    return (
      <div className="min-h-screen bg-[#1e2a38] flex items-center justify-center px-4">
        <div className="bg-[#243342] p-10 rounded-xl w-full max-w-md shadow-lg">
          <h2 className="text-white text-3xl font-bold mb-2 text-center">
            Admin <span className="text-cyan-400">Login</span>
          </h2>

          <p className="text-gray-400 text-center mb-8">
            Access your dashboard
          </p>

          {error && (
            <p className="text-red-400 text-sm mb-4 text-center">
              {error}
            </p>
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-[#1e2a38] border border-[#2d3e50] rounded text-white mb-4 focus:outline-none focus:border-cyan-400"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) =>
              e.key === 'Enter' && handleLogin()
            }
            className="w-full px-4 py-3 bg-[#1e2a38] border border-[#2d3e50] rounded text-white mb-6 focus:outline-none focus:border-cyan-400"
          />

          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full py-3 bg-cyan-400 text-[#1e2a38] font-bold rounded hover:bg-cyan-300 transition disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </div>
      </div>
    );
  }

  const filteredContacts = contacts.filter(
    (c) => activeTab === 'all' || !c.read
  );

  return (
    <div className="min-h-screen bg-[#1e2a38] text-white">

      {/* Header */}
      <div className="bg-[#243342] px-8 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">
          👋 Welcome,{' '}
          <span className="text-cyan-400">
            Ngabo Blaise
          </span>
        </h1>

        <div className="flex gap-4 items-center">
          <a
            href="/"
            className="text-gray-400 hover:text-cyan-400 transition text-sm"
          >
            Back to Portfolio
          </a>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded text-sm hover:bg-red-400 transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-8 py-8">

        <div className="bg-[#243342] rounded-xl p-6 text-center">
          <h3 className="text-4xl font-bold text-cyan-400">
            {contacts.length}
          </h3>

          <p className="text-gray-400 mt-2">
            Total Messages
          </p>
        </div>

        <div className="bg-[#243342] rounded-xl p-6 text-center">
          <h3 className="text-4xl font-bold text-cyan-400">
            {
              contacts.filter((c) => !c.read)
                .length
            }
          </h3>

          <p className="text-gray-400 mt-2">
            Unread Messages
          </p>
        </div>

        <div className="bg-[#243342] rounded-xl p-6 text-center">
          <h3 className="text-4xl font-bold text-cyan-400">
            {projects.length}
          </h3>

          <p className="text-gray-400 mt-2">
            Total Projects
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-8">
        <div className="flex gap-4 mb-6 flex-wrap">

          <button
            onClick={() =>
              setActiveTab('inbox')
            }
            className={`px-6 py-2 rounded font-semibold transition ${
              activeTab === 'inbox'
                ? 'bg-cyan-400 text-[#1e2a38]'
                : 'bg-[#243342] text-white'
            }`}
          >
            Inbox (
            {
              contacts.filter((c) => !c.read)
                .length
            }
            )
          </button>

          <button
            onClick={() =>
              setActiveTab('all')
            }
            className={`px-6 py-2 rounded font-semibold transition ${
              activeTab === 'all'
                ? 'bg-cyan-400 text-[#1e2a38]'
                : 'bg-[#243342] text-white'
            }`}
          >
            All Messages ({contacts.length})
          </button>
        </div>

        {/* Messages */}
        <div className="space-y-4 pb-10">

          {filteredContacts.map((contact) => (
            <div
              key={contact._id}
              className={`bg-[#243342] rounded-xl p-6 border-l-4 ${
                contact.read
                  ? 'border-gray-600'
                  : 'border-cyan-400'
              }`}
            >
              <div className="flex items-start justify-between flex-wrap gap-4">

                {/* Left Side */}
                <div className="flex-1">

                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-bold text-lg">
                      {contact.name}
                    </h3>

                    {!contact.read && (
                      <span className="bg-cyan-400 text-[#1e2a38] text-xs px-2 py-1 rounded font-bold">
                        NEW
                      </span>
                    )}
                  </div>

                  <p className="text-cyan-400 text-sm mb-1">
                    {contact.email}
                  </p>

                  {contact.subject && (
                    <p className="text-gray-400 text-sm mb-2">
                      {contact.subject}
                    </p>
                  )}

                  <p className="text-gray-300 leading-relaxed">
                    {contact.message}
                  </p>

                  <p className="text-gray-500 text-xs mt-3">
                    {new Date(
                      contact.createdAt
                    ).toLocaleString()}
                  </p>
                </div>

                {/* Right Side */}
                <div className="flex flex-col gap-2 min-w-[160px]">

                  {/* Gmail Reply */}
                  <a
                    href={`https://mail.google.com/mail/?view=cm&to=${contact.email}&su=Re: ${
                      contact.subject ||
                      'Your message'
                    }&body=Hi ${
                      contact.name
                    },%0A%0A`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-cyan-400 text-[#1e2a38] px-4 py-2 rounded text-sm font-bold hover:bg-cyan-300 transition text-center"
                  >
                    📧 Reply via Gmail
                  </a>

                  {!contact.read && (
                    <button
                      onClick={() =>
                        markAsRead(
                          contact._id
                        )
                      }
                      className="bg-[#1e2a38] text-white px-4 py-2 rounded text-sm hover:bg-gray-700 transition"
                    >
                      ✅ Mark Read
                    </button>
                  )}

                  <button
                    onClick={() =>
                      deleteContact(
                        contact._id
                      )
                    }
                    className="bg-red-500 text-white px-4 py-2 rounded text-sm hover:bg-red-400 transition"
                  >
                    🗑️ Delete
                  </button>

                </div>
              </div>
            </div>
          ))}

          {filteredContacts.length === 0 && (
            <div className="text-center text-gray-400 py-20">
              <p className="text-5xl mb-4">
                📭
              </p>

              <p className="text-xl">
                No messages yet!
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default Dashboard;