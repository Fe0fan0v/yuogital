import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { TopHeader } from './TopHeader'

export function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFC' }}>
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <TopHeader title="Дашборд" collapsed={collapsed} />
      <main
        style={{
          marginLeft: collapsed ? 80 : 256,
          padding: '32px',
          transition: 'margin-left 0.3s ease',
        }}
      >
        <Outlet />
      </main>
    </div>
  )
}
