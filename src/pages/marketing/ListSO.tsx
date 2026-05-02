import { useState } from 'react'
import Card from '../../components/Card'
import Tag from '../../components/Tag'

interface SO {
  id: string; customer: string; marketing: string
  date: string; type: string; status: string; total: string
}

const ALL_SO: SO[] = [
  {id:'SO-DOM-0042',customer:'PT Samudera Berkat', marketing:'Andini',date:'30 Apr 2026',type:'Domestic',     status:'DRAFT',     total:'Rp 24.500.000'},
  {id:'SO-DOM-0041',customer:'PT Maju Bersama',    marketing:'Andini',date:'29 Apr 2026',type:'Domestic',     status:'CONFIRMED', total:'Rp 18.200.000'},
  {id:'SO-INT-0018',customer:'CV Nusantara Trans', marketing:'Bagus', date:'29 Apr 2026',type:'International',status:'CONFIRMED', total:'USD 3.400'},
  {id:'SO-INT-0017',customer:'PT Lautan Mas',      marketing:'Dimas', date:'28 Apr 2026',type:'International',status:'INVOICED',  total:'USD 5.800'},
  {id:'SO-DOM-0040',customer:'PT Karya Anugerah',  marketing:'Citra', date:'27 Apr 2026',type:'Domestic',     status:'INVOICED',  total:'Rp 11.000.000'},
  {id:'SO-DOM-0039',customer:'CV Tirta Jaya',      marketing:'Bagus', date:'26 Apr 2026',type:'Domestic',     status:'CANCELLED', total:'Rp 8.750.000'},
  {id:'SO-INT-0016',customer:'PT Nusa Indah',      marketing:'Dimas', date:'25 Apr 2026',type:'International',status:'CONFIRMED', total:'USD 2.100'},
  {id:'SO-DOM-0038',customer:'PT Bahari Mandiri',  marketing:'Citra', date:'24 Apr 2026',type:'Domestic',     status:'INVOICED',  total:'Rp 31.200.000'},
]

const SO_STATUS_COLOR: Record<string, string> = {
  'DRAFT':    'oklch(0.55 0.15 250)',
  'CONFIRMED':'oklch(0.52 0.19 50)',
  'INVOICED': 'oklch(0.5 0.16 145)',
  'CANCELLED':'oklch(0.55 0.18 25)',
}

const SearchIcon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>

function CH({ children, align = 'left' }: { children: React.ReactNode; align?: 'left' | 'center' | 'right' }) {
  return (
    <th style={{ padding: '0 12px 10px', fontSize: 10.5, fontWeight: 600, color: 'var(--text-3)', letterSpacing: 1, textTransform: 'uppercase', textAlign: align, borderBottom: '1px solid var(--border)', whiteSpace: 'nowrap' }}>{children}</th>
  )
}

export default function ListSO() {
  const [q, setQ] = useState('')
  const filtered = ALL_SO.filter(so =>
    so.customer.toLowerCase().includes(q.toLowerCase()) ||
    so.id.toLowerCase().includes(q.toLowerCase()) ||
    so.marketing.toLowerCase().includes(q.toLowerCase())
  )
  return (
    <Card
      title="List Sales Order"
      subtitle={`${ALL_SO.length} sales order`}
      action={
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 8, height: 34, width: 220 }}>
          {SearchIcon}
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Cari SO…"
            style={{ flex: 1, border: 0, outline: 'none', background: 'transparent', fontFamily: 'inherit', fontSize: 12.5, color: 'var(--text-1)' }} />
        </div>
      }>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr>
            <CH>No. SO</CH><CH>Customer</CH><CH>Marketing</CH>
            <CH>Tipe</CH><CH align="right">Total</CH><CH align="center">Status</CH><CH align="right">Tanggal</CH>
          </tr></thead>
          <tbody>
            {filtered.map((so, i) => (
              <tr key={so.id}
                style={{ borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none', transition: 'background 0.1s', cursor: 'default' }}
                onMouseEnter={e => (e.currentTarget as HTMLTableRowElement).style.background = 'var(--bg-2)'}
                onMouseLeave={e => (e.currentTarget as HTMLTableRowElement).style.background = 'transparent'}>
                <td style={{ padding: 12, fontSize: 12, color: 'var(--text-3)', fontFamily: 'ui-monospace,monospace', whiteSpace: 'nowrap' }}>{so.id}</td>
                <td style={{ padding: 12, fontSize: 13, fontWeight: 500, color: 'var(--text-1)', whiteSpace: 'nowrap' }}>{so.customer}</td>
                <td style={{ padding: 12, fontSize: 13, color: 'var(--text-2)' }}>{so.marketing}</td>
                <td style={{ padding: 12 }}>
                  <span style={{ padding: '2px 7px', borderRadius: 4, fontSize: 11, fontWeight: 600, background: so.type === 'International' ? 'oklch(0.52 0.19 50 / 0.10)' : 'var(--bg-2)', color: so.type === 'International' ? 'oklch(0.52 0.19 50)' : 'var(--text-3)' }}>{so.type}</span>
                </td>
                <td style={{ padding: 12, fontSize: 13, color: 'var(--text-1)', textAlign: 'right', fontFamily: 'ui-monospace,monospace', fontWeight: 600, whiteSpace: 'nowrap' }}>{so.total}</td>
                <td style={{ padding: 12, textAlign: 'center' }}>
                  <Tag color={SO_STATUS_COLOR[so.status] ?? 'oklch(0.55 0.15 250)'}>{so.status}</Tag>
                </td>
                <td style={{ padding: 12, fontSize: 12, color: 'var(--text-3)', textAlign: 'right', fontFamily: 'ui-monospace,monospace', whiteSpace: 'nowrap' }}>{so.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
