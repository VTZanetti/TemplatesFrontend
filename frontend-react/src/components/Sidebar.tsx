import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { cn } from '@/lib/utils'

const boards = [
  { id: 'frontend', name: '/frontend/', description: 'Frontend Development' },
  { id: 'backend', name: '/backend/', description: 'Backend Development' },
  { id: 'fullstack', name: '/fullstack/', description: 'Full Stack' },
  { id: 'devops', name: '/devops/', description: 'DevOps & Cloud' },
  { id: 'mobile', name: '/mobile/', description: 'Mobile Development' },
  { id: 'ai', name: '/ai/', description: 'AI & Machine Learning' },
  { id: 'security', name: '/security/', description: 'Cybersecurity' },
  { id: 'tools', name: '/tools/', description: 'Dev Tools' },
]

export function Sidebar() {
  const { category } = useParams<{ category?: string }>()
  const [activeBoard, setActiveBoard] = useState(category || 'frontend')

  useEffect(() => {
    if (category) {
      setActiveBoard(category)
    } else {
      setActiveBoard('frontend')
    }
  }, [category])

  return (
    <aside className="hidden md:flex w-64 flex-col border-r border-border bg-card">
      <div className="p-6">
        <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-6">
          Categories
        </h2>
        <nav className="space-y-1">
          {boards.map((board) => (
            <Link
              key={board.id}
              to={`/${board.id}`}
              onClick={() => setActiveBoard(board.id)}
              className={cn(
                'block rounded px-3 py-2.5 text-sm transition-colors',
                activeBoard === board.id
                  ? 'bg-secondary text-primary'
                  : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground',
              )}
            >
              <div className="font-mono">{board.name}</div>
              <div className="text-xs mt-0.5 opacity-70">{board.description}</div>
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  )
}

