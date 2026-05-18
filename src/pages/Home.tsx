import './Home.css'

type HomeProps = {
  onOpenChat: () => void
}

export function Home({ onOpenChat }: HomeProps) {
  return (
    <div className="home">
      <p className="home-text">home</p>

      <button
        type="button"
        className="chat-fab"
        onClick={onOpenChat}
        aria-label="Open chat"
      >
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </button>
    </div>
  )
}
