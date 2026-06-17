import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'

type SidebarNavigationItemProps = {
  to: string
  label: string
  icon: ReactNode
}

function SidebarNavigationItem({ to, label, icon }: SidebarNavigationItemProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => `sidebar-nav-item ${isActive ? 'sidebar-nav-item-active' : ''}`}
    >
      <span className="sidebar-nav-icon" aria-hidden="true">
        {icon}
      </span>
      <span>{label}</span>
    </NavLink>
  )
}

export default SidebarNavigationItem
