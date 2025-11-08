import { Link } from 'react-router-dom'

export function Header() {
  return (
    <header className="border-b border-border bg-card">
      <div className="flex h-14 items-center justify-between px-6">
        <Link
          to="/"
          className="text-xl font-light tracking-wider text-foreground hover:text-primary transition-colors"
        >
          Zanetti Template
        </Link>
        <nav className="flex items-center gap-6">
          <Link
            to="/projects"
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Projects
          </Link>
          <Link
            to="/skills"
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Skills
          </Link>
        </nav>
      </div>
    </header>
  )
}

