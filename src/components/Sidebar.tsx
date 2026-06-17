import SidebarNavigationItem from './SidebarNavigationItem'

function BookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M6 4.8h8.6a3 3 0 0 1 3 3V19H8.8a2.8 2.8 0 0 0-2.8 2.8V4.8Z" />
      <path d="M6 4.8v15a2.8 2.8 0 0 0 2.8 2.8" />
    </svg>
  )
}

function LibraryIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M6 5h12v4H6z" />
      <path d="M6 11h12v4H6z" />
      <path d="M6 17h12v2H6z" />
    </svg>
  )
}

function SettingsIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <circle cx="12" cy="12" r="3.2" />
      <path d="M19.2 12a7.5 7.5 0 0 0-.08-1l2-1.55-2-3.46-2.45.8a7.6 7.6 0 0 0-1.73-1l-.38-2.55h-4l-.38 2.55a7.6 7.6 0 0 0-1.73 1l-2.45-.8-2 3.46 2 1.55a7.5 7.5 0 0 0 0 2l-2 1.55 2 3.46 2.45-.8a7.6 7.6 0 0 0 1.73 1l.38 2.55h4l.38-2.55a7.6 7.6 0 0 0 1.73-1l2.45.8 2-3.46-2-1.55c.05-.33.08-.66.08-1Z" />
    </svg>
  )
}

function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <div className="sidebar-branding">
        <span className="app-mark" aria-hidden="true">
          <BookIcon />
        </span>
        <div>
          <p className="sidebar-app-name">Learning Workspace</p>
          <p className="sidebar-app-caption text-secondary">Quiet technical notebook</p>
        </div>
      </div>

      <nav className="sidebar-nav" aria-label="Main">
        <SidebarNavigationItem to="/library" label="Library" icon={<LibraryIcon />} />
      </nav>

      <div className="sidebar-footer-nav">
        <SidebarNavigationItem to="/settings" label="Settings" icon={<SettingsIcon />} />
      </div>
    </aside>
  )
}

export default Sidebar
