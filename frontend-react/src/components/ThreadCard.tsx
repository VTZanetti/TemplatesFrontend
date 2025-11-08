import { Link } from 'react-router-dom'

export interface Thread {
  id: number
  title: string
  author: string
  timestamp: string
  replies: number
  content: string
}

interface ThreadCardProps {
  thread: Thread
}

export function ThreadCard({ thread }: ThreadCardProps) {
  return (
    <article className="group rounded border border-border bg-card p-6 transition-colors hover:border-primary/50">
      <Link to={`/thread/${thread.id}`} className="block">
        <div className="mb-3 flex items-start justify-between gap-4">
          <h2 className="text-lg font-normal leading-relaxed text-foreground group-hover:text-primary transition-colors">
            {thread.title}
          </h2>
          <span className="shrink-0 text-xs text-muted-foreground">{thread.timestamp}</span>
        </div>

        <p className="mb-4 text-sm leading-relaxed text-muted-foreground line-clamp-2">
          {thread.content}
        </p>

        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="font-mono">{thread.author}</span>
          <span>•</span>
          <span className="group-hover:text-primary transition-colors">
            {thread.replies} {thread.replies === 1 ? 'reply' : 'replies'}
          </span>
        </div>
      </Link>
    </article>
  )
}

