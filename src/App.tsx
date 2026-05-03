import { useState } from 'react'
import Login from './pages/Login'
import { type AppView } from './pages/RolePicker'
import SalesLayout from './pages/sales/SalesLayout'
import MarketingLayout from './pages/marketing/MarketingLayout'
import CSOLayout from './pages/cso/CSOLayout'
import TruckingLayout from './pages/trucking/TruckingLayout'
import FinanceLayout from './pages/finance/FinanceLayout'
import CEOLayout from './pages/ceo/CEOLayout'
import AdminLayout from './pages/admin/AdminLayout'
import CustomerLayout from './pages/customer/CustomerLayout'

type AppState = 'login' | AppView

export default function App() {
  const [state, setState] = useState<AppState>('login')

  if (state === 'login')     return <Login onLogin={role => setState(role)} />
  if (state === 'sales')     return <SalesLayout onBack={() => setState('login')} />
  if (state === 'marketing') return <MarketingLayout onBack={() => setState('login')} />
  if (state === 'cso')       return <CSOLayout onBack={() => setState('login')} />
  if (state === 'trucking')  return <TruckingLayout onBack={() => setState('login')} />
  if (state === 'finance')   return <FinanceLayout onBack={() => setState('login')} />
  if (state === 'ceo')       return <CEOLayout onBack={() => setState('login')} />
  if (state === 'admin')     return <AdminLayout onBack={() => setState('login')} />
  if (state === 'customer')  return <CustomerLayout onBack={() => setState('login')} />

  return null
}
