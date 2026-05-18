import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AGENT_ID } from '../config'
import { useVoltAgentChat } from '../hooks/useVoltAgentChat'
import { ChatMessage } from './ChatMessage'
import './Chat.css'

type ChatProps = {
  onBack: () => void
}

export function Chat({ onBack }: ChatProps) {
  const { messages, sendMessage, stop, status, error, clearError } =
    useVoltAgentChat()
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const isBusy = status === 'submitted' || status === 'streaming'

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, status])

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const text = input.trim()
    if (!text || isBusy) return

    setInput('')
    clearError()
    await sendMessage({ text })
  }

  return (
    <div className="chat">
      <header className="chat-header">
        <div>
          <button type="button" className="chat-back" onClick={onBack}>
            ← Home
          </button>
          <h1>AI Chat</h1>
          <p className="chat-subtitle">
            Powered by VoltAgent · <code>{AGENT_ID}</code>
          </p>
        </div>
        <span className={`status-pill status-${status}`}>{status}</span>
      </header>

      <main className="chat-messages" aria-live="polite">
        {messages.length === 0 ? (
          <div className="chat-empty">
            <p>
              Ask about candidates in the resume database — compare skills,
              find roles, or shortlist for a position.
            </p>
            <ul className="chat-suggestions">
              <li>Who has React and AWS experience?</li>
              <li>Compare Sarah Chen and David Kim</li>
              <li>Best candidate for a DevOps role in Austin?</li>
              <li>Show me EMP-008&apos;s full resume</li>
            </ul>
          </div>
        ) : (
          messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))
        )}
        {isBusy && messages.at(-1)?.role === 'user' && (
          <div className="typing-indicator" aria-label="Assistant is typing">
            <span />
            <span />
            <span />
          </div>
        )}
        <div ref={messagesEndRef} />
      </main>

      {error && (
        <div className="chat-error" role="alert">
          <p>{error.message}</p>
          <button type="button" onClick={clearError}>
            Dismiss
          </button>
        </div>
      )}

      <form className="chat-composer" onSubmit={handleSubmit}>
        <textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault()
              void handleSubmit(event)
            }
          }}
          placeholder="Message the assistant…"
          rows={1}
          disabled={isBusy}
          aria-label="Message"
        />
        <div className="composer-actions">
          {isBusy ? (
            <button type="button" className="btn-secondary" onClick={() => void stop()}>
              Stop
            </button>
          ) : (
            <button type="submit" className="btn-primary" disabled={!input.trim()}>
              Send
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
