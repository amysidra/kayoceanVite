import { useState } from 'react'
import Card from '../../components/Card'
import Tag from '../../components/Tag'
import { INQUIRIES, INQUIRY_STATUS_COLOR } from '../../data/mock'

const SearchIcon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>

function CH({ children, align = 'left' }: { children: React.ReactNode; align?: string }) {
  return (
    <th style={{ padding: '0 12px 10px', fontSize: 10.5, fontWeight: 600, color: 'var(--text-3)', letterSpacing: 1, textTransform: 'uppercase', textAlign: align as never, borderBottom: '1px solid var(--border)', whiteSpace: 'nowrap' }}>
      {children}
    </th>
  )
}

export default function ListInquiry() {
  const [q, setQ] = useState('')
  const filtered = INQUIRIES.filter(inq =>
    inq.customer.toLowerCase().includes(q.toLowerCase()) ||
    inq.marketing.toLowerCase().includes(q.toLowerCase()) ||
    inq.commodity.toLowerCase().includes(q.toLowerCase())
  )

  return (
    <Card title="Daftar Inquiry" subtitle={`${INQUIRIES.length} inquiry tercatat`} action={
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 8, height: 34, width: 220 }}>
        {SearchIcon}
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Cari inquiry…" style={{ flex: 1, border: 0, outline: 'none', background: 'transparent', fontFamily: 'inherit', fontSize: 12.5, color: 'var(--text-1)' }} />
      </div>
    }>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <CH>ID</CH><CH>Marketing</CH><CH>Customer Name</CH>
              <CH>Incoterm</CH><CH>POL</CH><CH>POD</CH>
              <CH>QTY</CH><CH>Commodity</CH>
              <CH align="center">Quotation</CH><CH align="center">Status</CH><CH align="right">Tgl</CH>
            </tr>
          </thead>
          <tbody>
            {filtered.map((inq, i) => (
              <tr key={inq.id} style={{ borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none' }}>
                <td style={{ padding: 12, fontSize: 11.5, color: 'var(--text-3)', fontFamily: 'ui-monospace,monospace', whiteSpace: 'nowrap' }}>{inq.id}</td>
                <td style={{ padding: 12, fontSize: 13, color: 'var(--text-2)' }}>{inq.marketing}</td>
                <td style={{ padding: 12, fontSize: 13, fontWeight: 500, color: 'var(--text-1)', whiteSpace: 'nowrap' }}>{inq.customer}</td>
                <td style={{ padding: 12, fontSize: 12.5, fontWeight: 600, color: 'var(--text-2)' }}>{inq.incoterm}</td>
                <td style={{ padding: 12, fontSize: 12.5, color: 'var(--text-2)' }}>{inq.pol}</td>
                <td style={{ padding: 12, fontSize: 12.5, color: 'var(--text-2)' }}>{inq.pod}</td>
                <td style={{ padding: 12, fontSize: 12.5, color: 'var(--text-2)', whiteSpace: 'nowrap' }}>{inq.qty}</td>
                <td style={{ padding: 12, fontSize: 12.5, color: 'var(--text-2)' }}>{inq.commodity}</td>
                <td style={{ padding: 12, textAlign: 'center' }}>
                  <span style={{ fontSize: 11.5, fontWeight: 700, color: inq.quotation === 'SUDAH' ? 'oklch(0.5 0.16 145)' : 'oklch(0.55 0.18 25)' }}>
                    {inq.quotation}
                  </span>
                </td>
                <td style={{ padding: 12, textAlign: 'center' }}>
                  <Tag color={INQUIRY_STATUS_COLOR[inq.status] ?? 'oklch(0.55 0.15 250)'}>{inq.status}</Tag>
                </td>
                <td style={{ padding: 12, fontSize: 12, color: 'var(--text-3)', textAlign: 'right', fontFamily: 'ui-monospace,monospace', whiteSpace: 'nowrap' }}>{inq.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
