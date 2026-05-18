import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import { useMemo, useState } from 'react'
import { agentChatUrl } from '../config'

export function useVoltAgentChat() {
  const [userId] = useState(() => crypto.randomUUID())
  const [conversationId] = useState(() => crypto.randomUUID())

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: agentChatUrl(),
        prepareSendMessagesRequest({ messages }) {
          const lastMessage = messages.at(-1)
          if (!lastMessage) {
            throw new Error('No message to send')
          }

          return {
            body: {
              input: [lastMessage],
              options: {
                memory: {
                  userId,
                  conversationId,
                },
                maxSteps: 10,
                context: {
                  domain: "hr-recruiting",
                  dataSource: "candidates.json",
                  candidateCount: 10,
                },
              },
            },
          }
        },
      }),
    [userId, conversationId],
  )

  return useChat({
    transport,
  })
}
