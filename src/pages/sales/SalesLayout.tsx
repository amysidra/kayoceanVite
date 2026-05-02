import { useState } from 'react'
import Sidebar, { type PageId } from '../../components/Sidebar'
import Topbar from '../../components/Topbar'
import Dashboard from './Dashboard'
import AddCustomer from './AddCustomer'
import ListCustomer from './ListCustomer'
import AddInquiry from './AddInquiry'
import ListInquiry from './ListInquiry'

const PAGE_META: Record<PageId, { section: string; subtitle: string; showPeriod?: boolean }> = {
  'dashboard':     { section: 'Sales · Dashboard', subtitle: 'Selamat pagi, Andi', showPeriod: true  },
  'add-customer':  { section: 'Sales · Customer',  subtitle: 'Tambah Customer Baru' },
  'list-customer': { section: 'Sales · Customer',  subtitle: 'Daftar Customer' },
  'add-inquiry':   { section: 'Sales · Inquiry',   subtitle: 'Catat Inquiry Baru' },
  'list-inquiry':  { section: 'Sales · Inquiry',   subtitle: 'Daftar Inquiry' },
}

interface Props {
  onBack: () => void
}

export default function SalesLayout({ onBack }: Props) {
  const [active, setActive] = useState<PageId>('dashboard')
  const meta = PAGE_META[active]

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', overflow: 'hidden' }}>
      <Sidebar active={active} onSelect={setActive} onBack={onBack} />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' }}>
        <Topbar section={meta.section} subtitle={meta.subtitle} showPeriod={meta.showPeriod} />
        <div style={{ flex: 1, overflow: 'auto', padding: '24px 32px 40px' }}>
          {active === 'dashboard'     && <Dashboard />}
          {active === 'add-customer'  && <AddCustomer />}
          {active === 'list-customer' && <ListCustomer />}
          {active === 'add-inquiry'   && <AddInquiry />}
          {active === 'list-inquiry'  && <ListInquiry />}
        </div>
      </main>
    </div>
  )
}
