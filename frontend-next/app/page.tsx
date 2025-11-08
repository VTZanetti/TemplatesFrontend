import { Sidebar } from "@/components/sidebar"
import { ThreadList } from "@/components/thread-list"
import { Header } from "@/components/header"

export default function Home() {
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
