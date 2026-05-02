import { useState, useEffect, useRef } from 'react'
import Card from '../../components/Card'
import Tag from '../../components/Tag'

interface Inquiry {
  id: string; marketing: string; customer: string; incoterm: string
  pol: string; pod: string; qty: string; commodity: string
  status: string; date: string; fu: number; visit: number
  phone: string; city: string; email: string
}

const ALL_INQUIRIES: Inquiry[] = [
  {id:'INQ-047',marketing:'Andini',customer:'PT Samudera Berkat',  incoterm:'FOB',pol:'Surabaya',  pod:'Singapore',   qty:'3 x 20ft',commodity:'Electronic Goods',  status:'PROGRESS',date:'30 Apr',fu:1,visit:0,phone:'0812-3456-7890',city:'Surabaya',  email:'hendra@samudera.co.id'},
  {id:'INQ-046',marketing:'Bagus', customer:'CV Nusantara Trans',  incoterm:'DDP',pol:'Jakarta',   pod:'Bandung',     qty:'2 truk',  commodity:'General Cargo',     status:'PROGRESS',date:'30 Apr',fu:2,visit:1,phone:'0821-9876-5432',city:'Jakarta',   email:'dewi@nusantara.com'},
  {id:'INQ-045',marketing:'Andini',customer:'PT Maju Bersama',     incoterm:'CIF',pol:'Semarang',  pod:'Batam',       qty:'1 x 40ft',commodity:'Machinery Parts',   status:'DEAL',    date:'29 Apr',fu:3,visit:2,phone:'0815-2233-4455',city:'Semarang',  email:'ahmad@maju.co.id'},
  {id:'INQ-044',marketing:'Dimas', customer:'PT Lautan Mas',       incoterm:'FOB',pol:'Balikpapan',pod:'Surabaya',    qty:'18 ton',  commodity:'Coal',              status:'DEAL',    date:'29 Apr',fu:2,visit:1,phone:'0856-7788-9900',city:'Balikpapan',email:'rina@lautan.com'},
  {id:'INQ-043',marketing:'Bagus', customer:'CV Tirta Jaya',       incoterm:'EXW',pol:'Medan',     pod:'Pekanbaru',   qty:'1 truk',  commodity:'FMCG',              status:'NOT DEAL',date:'28 Apr',fu:3,visit:1,phone:'0813-1122-3344',city:'Medan',     email:'budi@tirta.co.id'},
  {id:'INQ-042',marketing:'Citra', customer:'PT Karya Anugerah',   incoterm:'CFR',pol:'Bandung',   pod:'Makassar',    qty:'2 x 20ft',commodity:'Textile',           status:'DEAL',    date:'27 Apr',fu:4,visit:2,phone:'0877-5544-3322',city:'Bandung',   email:'joko@karya.co.id'},
  {id:'INQ-041',marketing:'Andini',customer:'CV Mitra Bahari',     incoterm:'FOB',pol:'Denpasar',  pod:'Surabaya',    qty:'1 x 40ft',commodity:'Furniture',         status:'PROGRESS',date:'26 Apr',fu:1,visit:0,phone:'0819-4433-2211',city:'Denpasar',  email:'sri@mitra.com'},
  {id:'INQ-040',marketing:'Citra', customer:'PT Bahari Mandiri',   incoterm:'DDP',pol:'Makassar',  pod:'Pare-Pare',   qty:'3 truk',  commodity:'Building Material', status:'CANCEL',  date:'25 Apr',fu:2,visit:1,phone:'0822-6677-8899',city:'Makassar',  email:'siti@bahari.com'},
  {id:'INQ-039',marketing:'Dimas', customer:'PT Nusa Indah',       incoterm:'FOB',pol:'Surabaya',  pod:'Kuala Lumpur',qty:'4 x 20ft',commodity:'Agricultural',      status:'PROGRESS',date:'24 Apr',fu:2,visit:1,phone:'0812-5566-7788',city:'Surabaya',  email:'budi@nusa.co.id'},
  {id:'INQ-038',marketing:'Andini',customer:'CV Global Trans',     incoterm:'CIF',pol:'Belawan',   pod:'Penang',      qty:'2 truk',  commodity:'Consumer Goods',    status:'NOT DEAL',date:'23 Apr',fu:3,visit:0,phone:'0856-3344-5566',city:'Medan',     email:'rudi@global.com'},
]

const STATUS_COLOR: Record<string, string> = {
  'DEAL':     'oklch(0.5 0.16 145)',
  'PROGRESS': 'oklch(0.52 0.19 50)',
  'NOT DEAL': 'oklch(0.55 0.18 25)',
  'CANCEL':   'oklch(0.55 0.15 250)',
}

const USERS = ['Andini Putri','Bagus Pradana','Citra Hastuti','Dimas Setiawan','Erlangga Wibowo']

const CalIcon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
const CheckIcon = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>

const IS: React.CSSProperties = {
  width: '100%', height: 36, padding: '0 10px',
  border: '1px solid var(--border)', borderRadius: 6,
  background: 'var(--surface)', fontFamily: 'inherit', fontSize: 13,
  color: 'var(--text-1)', outline: 'none',
}
const LS: React.CSSProperties = {
  display: 'block', fontSize: 10.5, fontWeight: 700, color: 'var(--text-3)',
  letterSpacing: 0.8, marginBottom: 5,
}

function fi(e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
  e.target.style.borderColor = 'oklch(0.52 0.19 50)'; e.target.style.boxShadow = '0 0 0 3px oklch(0.52 0.19 50 / 0.12)'
}
function fo(e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
  e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none'
}

function FI({ label, value, readOnly = false }: { label: string; value?: string; readOnly?: boolean }) {
  return (
    <div>
      <label style={LS}>{label}</label>
      <input defaultValue={value ?? ''} readOnly={readOnly} style={{ ...IS, background: readOnly ? 'var(--bg-2)' : 'var(--surface)', color: readOnly ? 'var(--text-2)' : 'var(--text-1)' }} onFocus={fi} onBlur={fo} />
    </div>
  )
}

function FDate({ label }: { label: string }) {
  return (
    <div>
      <label style={LS}>{label}</label>
      <div style={{ display: 'flex' }}>
        <input type="date" style={{ ...IS, flex: 1, borderRadius: '6px 0 0 6px', borderRight: 'none' }} onFocus={fi} onBlur={fo} />
        <button style={{ width: 36, height: 36, border: '1px solid var(--border)', borderRadius: '0 6px 6px 0', background: 'var(--bg-2)', color: 'var(--text-3)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{CalIcon}</button>
      </div>
    </div>
  )
}

function FSel({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label style={LS}>{required && <span style={{ color: 'oklch(0.55 0.20 25)' }}>* </span>}{label}</label>
      <select style={{ ...IS, cursor: 'pointer' }} onFocus={fi} onBlur={fo}>{children}</select>
    </div>
  )
}

function MultiSelect({ label, required, options }: { label: string; required?: boolean; options: string[] }) {
  const [open, setOpen] = useState(false)
  const [sel, setSel] = useState<string[]>([])
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])
  const toggle = (v: string) => setSel(prev => prev.includes(v) ? prev.filter(x => x !== v) : [...prev, v])
  return (
    <div ref={ref}>
      <label style={LS}>{required && <span style={{ color: 'oklch(0.55 0.20 25)' }}>* </span>}{label}</label>
      <div style={{ position: 'relative' }}>
        <div onClick={() => setOpen(o => !o)} style={{ ...IS, height: 'auto', minHeight: 36, padding: '4px 28px 4px 8px', cursor: 'pointer', display: 'flex', flexWrap: 'wrap', gap: 4, alignItems: 'center', userSelect: 'none' }}>
          {sel.length === 0
            ? <span style={{ color: 'var(--text-3)', fontSize: 12.5 }}>Pilih opsi…</span>
            : sel.map(s => <span key={s} style={{ background: 'oklch(0.52 0.19 50 / 0.10)', color: 'oklch(0.52 0.19 50)', borderRadius: 4, padding: '1px 6px', fontSize: 12, fontWeight: 600 }}>{s}</span>)}
          <span style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)', fontSize: 10, pointerEvents: 'none' }}>{open ? '▲' : '▼'}</span>
        </div>
        {open && (
          <div style={{ position: 'absolute', top: 'calc(100% + 2px)', left: 0, right: 0, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, zIndex: 200, boxShadow: '0 4px 16px rgba(0,0,0,0.10)' }}>
            {options.map(o => (
              <div key={o} onClick={() => toggle(o)}
                style={{ padding: '9px 12px', cursor: 'pointer', fontSize: 13, fontWeight: sel.includes(o) ? 700 : 400, background: sel.includes(o) ? 'oklch(0.52 0.19 50)' : 'transparent', color: sel.includes(o) ? '#fff' : 'var(--text-1)', display: 'flex', alignItems: 'center', gap: 8 }}
                onMouseEnter={e => { if (!sel.includes(o)) (e.currentTarget as HTMLDivElement).style.background = 'var(--bg-2)' }}
                onMouseLeave={e => { if (!sel.includes(o)) (e.currentTarget as HTMLDivElement).style.background = 'transparent' }}>
                {o}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function InfoDialog({ inquiry, onClose }: { inquiry: Inquiry; onClose: () => void }) {
  const [tab, setTab] = useState<'perusahaan' | 'followup' | 'penawaran'>('perusahaan')
  const G2: React.CSSProperties = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }
  const G3: React.CSSProperties = { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }
  const TABS = [
    { id: 'perusahaan' as const, label: 'INFO PERUSAHAAN' },
    { id: 'followup'   as const, label: 'FOLLOW UP' },
    { id: 'penawaran'  as const, label: 'PENAWARAN' },
  ]
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.38)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div style={{ background: 'var(--surface)', borderRadius: 10, width: 780, maxHeight: '90vh', display: 'flex', flexDirection: 'column', boxShadow: '0 20px 60px rgba(0,0,0,0.20)', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px 0' }}>
          <span style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-1)' }}>Info · {inquiry.id}</span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '7px 16px', background: 'oklch(0.52 0.19 50)', color: '#fff', border: 0, borderRadius: 6, fontSize: 12.5, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>
              {CheckIcon} Save
            </button>
            <button onClick={onClose} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '7px 14px', background: 'var(--bg-2)', color: 'var(--text-2)', border: '1px solid var(--border)', borderRadius: 6, fontSize: 12.5, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>Close</button>
          </div>
        </div>

        <div style={{ display: 'flex', padding: '12px 20px 0', borderBottom: '1px solid var(--border)' }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              style={{ padding: '8px 16px', border: 0, borderBottom: tab === t.id ? '2px solid oklch(0.52 0.19 50)' : '2px solid transparent', background: 'transparent', color: tab === t.id ? 'oklch(0.52 0.19 50)' : 'var(--text-3)', fontFamily: 'inherit', fontSize: 11.5, fontWeight: 600, letterSpacing: 0.4, cursor: 'pointer', whiteSpace: 'nowrap', transition: 'color 0.12s' }}>
              {t.label}
            </button>
          ))}
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px 24px' }}>
          {tab === 'perusahaan' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={G2}><FI label="INQUIRY ID" value={inquiry.id} readOnly /><FI label="TANGGAL" value={inquiry.date} readOnly /></div>
              <div style={G2}><FI label="CUSTOMER NAME" value={inquiry.customer} readOnly /><FI label="MARKETING" value={inquiry.marketing} readOnly /></div>
              <div style={G2}><FI label="PHONE" value={inquiry.phone} readOnly /><FI label="EMAIL" value={inquiry.email} readOnly /></div>
              <div style={G2}><FI label="KOTA" value={inquiry.city} readOnly /><FI label="COMMODITY" value={inquiry.commodity} readOnly /></div>
              <div style={G3}><FI label="INCOTERM" value={inquiry.incoterm} readOnly /><FI label="PORT OF LOADING" value={inquiry.pol} readOnly /><FI label="PORT OF DESTINATION" value={inquiry.pod} readOnly /></div>
              <div style={G2}>
                <FI label="QTY" value={inquiry.qty} readOnly />
                <div>
                  <label style={LS}>STATUS</label>
                  <div style={{ marginTop: 6 }}><Tag color={STATUS_COLOR[inquiry.status] ?? 'oklch(0.55 0.15 250)'}>{inquiry.status}</Tag></div>
                </div>
              </div>
            </div>
          )}
          {tab === 'followup' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={G2}><FDate label="TELEPON TANGGAL" /><FI label="HASIL FU 1" /></div>
              <div style={G2}><FI label="HASIL FU 2" /><FI label="HASIL FU 3" /></div>
              <div style={G2}><FI label="VISIT 1" /><FDate label="VISIT 1 TANGGAL" /></div>
              <div style={G2}>
                <FSel label="VISIT 2"><option>None</option><option>Done</option><option>Cancelled</option><option>Rescheduled</option></FSel>
                <FDate label="VISIT 2 TANGGAL" />
              </div>
              <div style={G2}>
                <FSel label="VISIT 3"><option>None</option><option>Done</option><option>Cancelled</option><option>Rescheduled</option></FSel>
                <FDate label="VISIT 3 TANGGAL" />
              </div>
              <div style={G2}>
                <div>
                  <label style={LS}>HASIL VISIT</label>
                  <textarea style={{ ...IS, height: 90, resize: 'vertical', padding: '8px 10px' } as React.CSSProperties} onFocus={fi} onBlur={fo} />
                </div>
                <FSel label="USER UPDATE" required>
                  <option value="">None</option>
                  {USERS.map(u => <option key={u}>{u}</option>)}
                </FSel>
              </div>
            </div>
          )}
          {tab === 'penawaran' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={G2}><FDate label="SUBMIT PENAWARAN TANGGAL" /><FI label="HASIL KOMUNIKASI" /></div>
              <div style={G2}>
                <MultiSelect label="REMARKS" options={['NOT POTENTIAL','POTENTIAL']} />
                <MultiSelect label="STATUS" required options={['CANCEL','DEAL','NOT DEAL','PROGRESS']} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const SearchIcon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>

function CH({ children, align = 'left' }: { children: React.ReactNode; align?: 'left' | 'center' | 'right' }) {
  return (
    <th style={{ padding: '0 12px 10px', fontSize: 10.5, fontWeight: 600, color: 'var(--text-3)', letterSpacing: 1, textTransform: 'uppercase', textAlign: align, borderBottom: '1px solid var(--border)', whiteSpace: 'nowrap' }}>{children}</th>
  )
}

export default function ListInquiry() {
  const [q, setQ] = useState('')
  const [selected, setSelected] = useState<Inquiry | null>(null)
  const filtered = ALL_INQUIRIES.filter(inq =>
    inq.customer.toLowerCase().includes(q.toLowerCase()) ||
    inq.marketing.toLowerCase().includes(q.toLowerCase()) ||
    inq.commodity.toLowerCase().includes(q.toLowerCase())
  )
  return (
    <>
      {selected && <InfoDialog inquiry={selected} onClose={() => setSelected(null)} />}
      <Card
        title="List Inquiry"
        subtitle={`${ALL_INQUIRIES.length} inquiry · klik baris untuk Follow Up & Visit`}
        action={
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 8, height: 34, width: 220 }}>
            {SearchIcon}
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Cari inquiry…"
              style={{ flex: 1, border: 0, outline: 'none', background: 'transparent', fontFamily: 'inherit', fontSize: 12.5, color: 'var(--text-1)' }} />
          </div>
        }>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead><tr>
              <CH>ID</CH><CH>Marketing</CH><CH>Customer</CH><CH>Incoterm</CH>
              <CH>POL</CH><CH>POD</CH><CH>QTY</CH><CH>Commodity</CH>
              <CH align="center">FU</CH><CH align="center">Visit</CH>
              <CH align="center">Status</CH><CH align="right">Tgl</CH>
            </tr></thead>
            <tbody>
              {filtered.map((inq, i) => (
                <tr key={inq.id} onClick={() => setSelected(inq)}
                  style={{ borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none', cursor: 'pointer', transition: 'background 0.1s' }}
                  onMouseEnter={e => (e.currentTarget as HTMLTableRowElement).style.background = 'var(--bg-2)'}
                  onMouseLeave={e => (e.currentTarget as HTMLTableRowElement).style.background = 'transparent'}>
                  <td style={{ padding: '11px 12px', fontSize: 11.5, color: 'var(--text-3)', fontFamily: 'ui-monospace,monospace', whiteSpace: 'nowrap' }}>{inq.id}</td>
                  <td style={{ padding: '11px 12px', fontSize: 13, color: 'var(--text-2)' }}>{inq.marketing}</td>
                  <td style={{ padding: '11px 12px', fontSize: 13, fontWeight: 500, color: 'var(--text-1)', whiteSpace: 'nowrap' }}>{inq.customer}</td>
                  <td style={{ padding: '11px 12px', fontSize: 12.5, fontWeight: 600, color: 'var(--text-2)' }}>{inq.incoterm}</td>
                  <td style={{ padding: '11px 12px', fontSize: 12.5, color: 'var(--text-2)' }}>{inq.pol}</td>
                  <td style={{ padding: '11px 12px', fontSize: 12.5, color: 'var(--text-2)' }}>{inq.pod}</td>
                  <td style={{ padding: '11px 12px', fontSize: 12.5, color: 'var(--text-2)', whiteSpace: 'nowrap' }}>{inq.qty}</td>
                  <td style={{ padding: '11px 12px', fontSize: 12.5, color: 'var(--text-2)' }}>{inq.commodity}</td>
                  <td style={{ padding: '11px 12px', textAlign: 'center' }}>
                    <span style={{ display: 'inline-block', minWidth: 24, padding: '1px 6px', borderRadius: 4, background: inq.fu > 0 ? 'oklch(0.52 0.19 50 / 0.12)' : 'var(--bg-2)', color: inq.fu > 0 ? 'oklch(0.52 0.19 50)' : 'var(--text-3)', fontSize: 11.5, fontWeight: 700, fontFamily: 'ui-monospace,monospace' }}>{inq.fu}x</span>
                  </td>
                  <td style={{ padding: '11px 12px', textAlign: 'center' }}>
                    <span style={{ display: 'inline-block', minWidth: 24, padding: '1px 6px', borderRadius: 4, background: inq.visit > 0 ? 'oklch(0.58 0.17 60 / 0.12)' : 'var(--bg-2)', color: inq.visit > 0 ? 'oklch(0.58 0.17 60)' : 'var(--text-3)', fontSize: 11.5, fontWeight: 700, fontFamily: 'ui-monospace,monospace' }}>{inq.visit}x</span>
                  </td>
                  <td style={{ padding: '11px 12px', textAlign: 'center' }}>
                    <Tag color={STATUS_COLOR[inq.status] ?? 'oklch(0.55 0.15 250)'}>{inq.status}</Tag>
                  </td>
                  <td style={{ padding: '11px 12px', fontSize: 12, color: 'var(--text-3)', textAlign: 'right', fontFamily: 'ui-monospace,monospace', whiteSpace: 'nowrap' }}>{inq.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  )
}
