import { useState } from 'react';

const INITIAL_TICKETS = [
  { id: 'INC-1042', title: 'VPN gateway timeout for remote engineering', priority: 'High', status: 'In Progress', assignee: 'A. Sharma' },
  { id: 'INC-1043', title: 'Laptop docking station replacement request', priority: 'Low', status: 'Open', assignee: 'R. Verma' },
  { id: 'INC-1044', title: 'SSO login failure on staging portal', priority: 'Critical', status: 'Resolved', assignee: 'K. Nair' },
];

const INITIAL_ASSETS = [
  { tag: 'AST-881', name: 'MacBook Pro 16" M3', owner: 'Priya Menon', status: 'Assigned' },
  { tag: 'AST-882', name: 'Dell PowerEdge R750', owner: 'DC-Rack-B4', status: 'Active' },
  { tag: 'AST-883', name: 'ThinkPad X1 Carbon', owner: 'Unassigned Pool', status: 'Available' },
];

export default function App() {
  const [tab, setTab] = useState('tickets');
  const [tickets, setTickets] = useState(INITIAL_TICKETS);
  const [assets] = useState(INITIAL_ASSETS);
  const [newTitle, setNewTitle] = useState('');
  const [priority, setPriority] = useState('Medium');

  function handleAddTicket(e) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const nextNum = 1045 + tickets.length;
    setTickets([
      {
        id: `INC-${nextNum}`,
        title: newTitle.trim(),
        priority,
        status: 'Open',
        assignee: 'Unassigned',
      },
      ...tickets,
    ]);
    setNewTitle('');
  }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '24px', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Enterprise IT Service &amp; Asset Management</h1>
      <p>Live workspace preview — incidents, service requests, and hardware assets.</p>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
        <button onClick={() => setTab('tickets')}>
          Service Tickets ({tickets.length})
        </button>
        <button onClick={() => setTab('assets')}>
          IT Assets ({assets.length})
        </button>
      </div>

      {tab === 'tickets' ? (
        <div>
          <form onSubmit={handleAddTicket} style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
            <input
              type="text"
              placeholder="New incident or service request..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              style={{ flex: 1, padding: '8px' }}
            />
            <select value={priority} onChange={(e) => setPriority(e.target.value)} style={{ padding: '8px' }}>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
            <button type="submit" style={{ padding: '8px 14px' }}>Add Ticket</button>
          </form>

          <ul>
            {tickets.map((t) => (
              <li key={t.id} style={{ marginBottom: '10px' }}>
                <strong>{t.id}</strong> — {t.title} [{t.priority} | {t.status} | {t.assignee}]
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <ul>
          {assets.map((a) => (
            <li key={a.tag} style={{ marginBottom: '10px' }}>
              <strong>{a.tag}</strong> — {a.name} ({a.owner} — {a.status})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}