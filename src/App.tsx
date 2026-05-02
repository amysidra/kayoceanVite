import { useState } from 'react'
import Login from './pages/Login'
import { type AppView } from './pages/RolePicker'
import SalesLayout from './pages/sales/SalesLayout'
import MarketingLayout from './pages/marketing/MarketingLayout'

type AppState = 'login' | AppView

export default function App() {
  const [state, setState] = useState<AppState>('login')

  if (state === 'login')
    return <Login onLogin={role => setState(role)} />

  if (state === 'sales')
    return <SalesLayout onBack={() => setState('login')} />

  if (state === 'marketing')
    return <MarketingLayout onBack={() => setState('login')} />

  return null
}
