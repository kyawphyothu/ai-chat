export const AGENT_ID =
  import.meta.env.VITE_VOLTAGENT_AGENT_ID ?? 'my-voltagent-app'

/** VoltAgent API base URL. Use `/api` in dev (Vite proxy) or full URL in production. */
export const API_BASE_URL =
  import.meta.env.VITE_VOLTAGENT_API_URL ?? '/api'

export function agentChatUrl(agentId = AGENT_ID) {
  return `${API_BASE_URL}/agents/${agentId}/chat`
}
