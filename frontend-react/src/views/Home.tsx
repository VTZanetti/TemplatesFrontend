import { Header } from '@/components/Header'
import { Sidebar } from '@/components/Sidebar'
import { ThreadList } from '@/components/ThreadList'

export function Home() {
  return (
    <div className="flex h-screen flex-col bg-background">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <ThreadList />
      </div>
    </div>
  )
}

