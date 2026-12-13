import { useEffect, useState } from 'react';

export default function App() {
  const [tickets, setTickets] = useState([]);
  const [assets, setAssets] = useState([]);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [assignee, setAssignee] = useState('');
  const [aiAdvice, setAiAdvice] = useState(null);
  const [error, setError] = useState('');

  const loadData = async () => {
    try {
      const [ticketsRes, assetsRes] = await Promise.all([
        fetch('/api/tickets'),
        fetch('/api/assets'),
      ]);
      if (!ticketsRes.ok || !assetsRes.ok) {
        throw new Error('Backend request failed');
      }
      setTickets(await ticketsRes.json());
      setAssets(await assetsRes.json());
      setError('');
    } catch (err) {
      setError('Cannot reach Spring Boot backend on port 8080. Make sure it is running.');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAnalyzeWithAI = async () => {
    if (!title.trim()) return;
    try {
      const res = await fetch('/ai/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });
      if (!res.ok) throw new Error('AI request failed');
      const data = await res.json();
      setAiAdvice(data);
      setPriority(data.suggested_priority);
      setError('');
    } catch (err) {
      setError('Cannot reach Python AI service on port 8000. Make sure Uvicorn is running.');
    }
  };

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const res = await fetch('/api/tickets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        priority,
        status: 'Open',
        assignee: assignee.trim() || 'Unassigned',
      }),
    });
    if (res.ok) {
      setTitle('');
      setAssignee('');
      setAiAdvice(null);
      loadData();
    }
  };

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 960, margin: '2rem auto', padding: '0 1rem' }}>
      <h1 style={{ lineHeight: 1.3 }}>Enterprise IT Service & Asset Management</h1>
      {error && <p style={{ color: 'crimson', fontWeight: 600 }}>{error}</p>}

      <section style={{ marginBottom: '2rem', padding: '1rem', border: '1px solid #ddd', borderRadius: 8 }}>
        <h2>Create New Incident Ticket</h2>
        <form onSubmit={handleCreateTicket} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Describe the IT issue..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ flex: 2, minWidth: 220, padding: '0.5rem' }}
          />
          <button
            type="button"
            onClick={handleAnalyzeWithAI}
            style={{ padding: '0.5rem 1rem', cursor: 'pointer', background: '#eef4ff', border: '1px solid #99b8ff' }}
          >
            AI Auto-Triage
          </button>
          <select value={priority} onChange={(e) => setPriority(e.target.value)} style={{ padding: '0.5rem' }}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Critical</option>
          </select>
          <input
            type="text"
            placeholder="Assignee (optional)"
            value={assignee}
            onChange={(e) => setAssignee(e.target.value)}
            style={{ flex: 1, minWidth: 140, padding: '0.5rem' }}
          />
          <button type="submit" style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}>Submit Ticket</button>
        </form>

        {aiAdvice && (
          <div style={{ marginTop: '1rem', padding: '0.75rem', background: '#f6faff', borderLeft: '4px solid #2563eb' }}>
            <strong>AI Triage Result:</strong> {aiAdvice.category} (Priority set to <strong>{aiAdvice.suggested_priority}</strong>)
            <div style={{ marginTop: '0.25rem', color: '#333' }}>
              <strong>Recommended Action:</strong> {aiAdvice.recommended_action}
            </div>
          </div>
        )}
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2>Active Tickets ({tickets.length})</h2>
        <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f4f4f4', textAlign: 'left' }}>
              <th>ID</th>
              <th>Title</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Assignee</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.title}</td>
                <td>{t.priority}</td>
                <td>{t.status}</td>
                <td>{t.assignee}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section>
        <h2>IT Assets ({assets.length})</h2>
        <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f4f4f4', textAlign: 'left' }}>
              <th>Asset Tag</th>
              <th>Device Name</th>
              <th>Owner</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {assets.map((a) => (
              <tr key={a.tag}>
                <td>{a.tag}</td>
                <td>{a.name}</td>
                <td>{a.owner}</td>
                <td>{a.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}