import type { UIMessage } from 'ai'
import { getMessageText } from '../lib/messages'

type ChatMessageProps = {
  message: UIMessage
}

function ToolPart({ part }: { part: UIMessage['parts'][number] }) {
  if (part.type === 'dynamic-tool') {
    return (
      <div className="tool-part">
        <span className="tool-label">Tool</span>
        <code>{part.toolName}</code>
        {part.state === 'output-available' && (
          <pre>{JSON.stringify(part.output, null, 2)}</pre>
        )}
        {part.state === 'output-error' && (
          <p className="tool-error">{part.errorText}</p>
        )}
      </div>
    )
  }

  if (part.type.startsWith('tool-')) {
    const toolName = part.type.slice('tool-'.length)
    return (
      <div className="tool-part">
        <span className="tool-label">Tool</span>
        <code>{toolName}</code>
        {'state' in part && part.state === 'output-available' && 'output' in part && (
          <pre>{JSON.stringify(part.output, null, 2)}</pre>
        )}
      </div>
    )
  }

  return null
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user'
  const text = getMessageText(message)
  const toolParts = message.parts.filter(
    (part) => part.type === 'dynamic-tool' || part.type.startsWith('tool-'),
  )
  const reasoningParts = message.parts.filter((part) => part.type === 'reasoning')

  return (
    <article className={`message ${isUser ? 'message-user' : 'message-assistant'}`}>
      <div className="message-meta">
        <span className="message-role">{isUser ? 'You' : 'Assistant'}</span>
      </div>
      <div className="message-body">
        {reasoningParts.map((part, index) =>
          part.type === 'reasoning' ? (
            <details key={`reasoning-${index}`} className="reasoning">
              <summary>Reasoning</summary>
              <p>{part.text}</p>
            </details>
          ) : null,
        )}
        {toolParts.map((part, index) => (
          <ToolPart key={`tool-${index}`} part={part} />
        ))}
        {text ? <p className="message-text">{text}</p> : null}
      </div>
    </article>
  )
}
