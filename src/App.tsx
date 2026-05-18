import { useState } from 'react'
import { Chat } from './components/Chat'
import { Home } from './pages/Home'

type Page = 'home' | 'chat'

function App() {
  const [page, setPage] = useState<Page>('home')

  if (page === 'chat') {
    return <Chat onBack={() => setPage('home')} />
  }

  return <Home onOpenChat={() => setPage('chat')} />
}

export default App
