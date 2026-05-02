import { useState } from 'react'
import Card from '../../components/Card'
import Tag from '../../components/Tag'
import { CUSTOMERS, CUSTOMER_STATUS_COLOR } from '../../data/mock'

const SearchIcon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>

function CH({ children, align = 'left' }: { children: React.ReactNode; align?: string }) {
  return (
    <th style={{ padding: '0 12px 10px', fontSize: 10.5, fontWeight: 600, color: 'var(--text-3)', letterSpacing: 1, textTransform: 'uppercase', textAlign: align as never, borderBottom: '1px solid var(--border)', whiteSpace: 'nowrap' }}>
      {children}
    </th>
  )
}

export default function ListCustomer() {
  const [q, setQ] = useState('')
  const filtered = CUSTOMERS.filter(c =>
    c.name.toLowerCase().includes(q.toLowerCase()) ||
    c.marketing.toLowerCase().includes(q.toLowerCase()) ||
    c.city.toLowerCase().includes(q.toLowerCase())
  )

  return (
    <Card title="Daftar Client" subtitle={`${CUSTOMERS.length} client terdaftar`} action={
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 8, height: 34, width: 220 }}>
        {SearchIcon}
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Cari client…" style={{ flex: 1, border: 0, outline: 'none', background: 'transparent', fontFamily: 'inherit', fontSize: 12.5, color: 'var(--text-1)' }} />
      </div>
    }>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <CH>ID</CH><CH>Client Name</CH><CH>Marketing</CH>
              <CH>Mobile</CH><CH>Email</CH><CH>City</CH>
              <CH align="center">Active</CH><CH align="center">Status</CH><CH align="right">Tanggal</CH>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c, i) => (
              <tr key={c.id} style={{ borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none' }}>
                <td style={{ padding: 12, fontSize: 11.5, color: 'var(--text-3)', fontFamily: 'ui-monospace,monospace', whiteSpace: 'nowrap' }}>{c.id}</td>
                <td style={{ padding: 12 }}><div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-1)' }}>{c.name}</div></td>
                <td style={{ padding: 12, fontSize: 13, color: 'var(--text-2)' }}>{c.marketing}</td>
                <td style={{ padding: 12, fontSize: 12.5, color: 'var(--text-2)', fontFamily: 'ui-monospace,monospace', whiteSpace: 'nowrap' }}>{c.mobile}</td>
                <td style={{ padding: 12, fontSize: 12, color: 'var(--text-3)' }}>{c.email}</td>
                <td style={{ padding: 12, fontSize: 13, color: 'var(--text-2)' }}>{c.city}</td>
                <td style={{ padding: 12, textAlign: 'center' }}>
                  <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 4, background: c.active ? 'oklch(0.6 0.16 145)' : 'var(--border-strong)' }} />
                </td>
                <td style={{ padding: 12, textAlign: 'center' }}>
                  <Tag color={CUSTOMER_STATUS_COLOR[c.status] ?? 'oklch(0.55 0.15 250)'}>{c.status}</Tag>
                </td>
                <td style={{ padding: 12, fontSize: 12, color: 'var(--text-3)', textAlign: 'right', fontFamily: 'ui-monospace,monospace', whiteSpace: 'nowrap' }}>{c.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
