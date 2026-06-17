import type { ReactNode } from 'react'
import Sidebar from './Sidebar'
import PageContainer from './PageContainer'

type AppShellProps = {
  children: ReactNode
}

function AppShell({ children }: AppShellProps) {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-area" aria-label="Page content">
        <PageContainer>{children}</PageContainer>
      </main>
    </div>
  )
}

export default AppShell
