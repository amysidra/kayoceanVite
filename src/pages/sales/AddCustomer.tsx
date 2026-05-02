import { useState } from 'react'
import { FInput, FSelect } from '../../components/FormField'
import { MARKETERS } from '../../data/mock'

const CheckIcon = <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
const XIcon = <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M1 1l10 10M11 1L1 11"/></svg>

function Saved({ onReset }: { onReset: () => void }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 400, gap: 16 }}>
      <div style={{ width: 56, height: 56, borderRadius: 28, background: 'oklch(0.65 0.15 155 / 0.12)', color: 'oklch(0.5 0.16 155)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{CheckIcon}</div>
      <div style={{ fontFamily: '"Poppins","Geist",sans-serif', fontSize: 28, color: 'var(--text-1)', letterSpacing: -0.4 }}>Client tersimpan!</div>
      <div style={{ fontSize: 13, color: 'var(--text-3)' }}>Data client berhasil ditambahkan ke sistem.</div>
      <button onClick={onReset} style={{ marginTop: 8, padding: '10px 24px', background: 'var(--accent)', color: '#fff', border: 0, borderRadius: 8, fontSize: 14, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>Tambah lagi</button>
    </div>
  )
}

export default function AddCustomer() {
  const [saved, setSaved] = useState(false)
  const [active, setActive] = useState(true)

  if (saved) return <Saved onReset={() => setSaved(false)} />

  const cardStyle: React.CSSProperties = { border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden', background: 'var(--surface)' }
  const cardHead: React.CSSProperties = { background: 'var(--bg-2)', padding: '10px 16px', fontSize: 12, fontWeight: 600, color: 'var(--text-2)', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }
  const cardBody: React.CSSProperties = { padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 1200 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-1)' }}>Client Form</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => setSaved(true)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 18px', background: 'var(--success)', color: '#fff', border: 0, borderRadius: 7, fontSize: 13, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>
            {CheckIcon} Save
          </button>
          <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', background: 'var(--danger)', color: '#fff', border: 0, borderRadius: 7, fontSize: 13, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>
            {XIcon} Cancel
          </button>
        </div>
      </div>

      <div style={cardStyle}>
        <div style={cardHead}>
          <span>Personal Information</span>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontWeight: 500 }}>
            <span style={{ fontSize: 12, color: 'var(--text-2)' }}>Active</span>
            <input type="checkbox" checked={active} onChange={e => setActive(e.target.checked)} style={{ width: 15, height: 15, accentColor: 'var(--accent)', cursor: 'pointer' }} />
          </label>
        </div>
        <div style={{ ...cardBody, maxWidth: 480 }}>
          <FInput label="Client Name" placeholder="Nama perusahaan / client" required />
          <FSelect label="Marketing">
            {MARKETERS.map(m => <option key={m}>{m}</option>)}
          </FSelect>
          <FSelect label="Language">
            <option>Use System Language</option>
            <option>Bahasa Indonesia</option>
            <option>English</option>
          </FSelect>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={cardStyle}>
          <div style={cardHead}><span>Address</span></div>
          <div style={cardBody}>
            <FInput label="Street Address" placeholder="Jl. ..." />
            <FInput label="Street Address 2" placeholder="Gedung, lantai, unit ..." />
            <FInput label="City" placeholder="Surabaya, Jakarta ..." />
            <FInput label="State / Province" placeholder="Jawa Timur ..." />
            <FInput label="Zip Code" placeholder="60123" />
            <FSelect label="Country">
              <option>Indonesia</option><option>Singapore</option>
              <option>Malaysia</option><option>Australia</option><option>Other</option>
            </FSelect>
          </div>
        </div>
        <div style={cardStyle}>
          <div style={cardHead}><span>Contact Information</span></div>
          <div style={cardBody}>
            <FInput label="Phone Number" placeholder="+62 31 ..." type="tel" />
            <FInput label="Fax Number" placeholder="+62 31 ..." type="tel" />
            <FInput label="Mobile Number" placeholder="+62 812 ..." type="tel" required />
            <FInput label="Email Address" placeholder="email@perusahaan.com" type="email" />
            <FInput label="Web Address" placeholder="https://..." type="url" />
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={cardStyle}>
          <div style={cardHead}><span>Personal Information</span></div>
          <div style={cardBody}>
            <FSelect label="Gender">
              <option>Male</option><option>Female</option>
            </FSelect>
            <FInput label="Birthdate" type="date" />
          </div>
        </div>
        <div style={cardStyle}>
          <div style={cardHead}><span>Taxes Information</span></div>
          <div style={cardBody}>
            <FInput label="VAT ID / NPWP" placeholder="00.000.000.0-000.000" />
            <FInput label="Taxes Code" placeholder="Kode pajak ..." />
          </div>
        </div>
      </div>
    </div>
  )
}
