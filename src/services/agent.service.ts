import api from "../lib/api";
import type { AgentRegisterRequest, AgentProfile } from "../types/api";

export async function registerAgent(data: AgentRegisterRequest): Promise<AgentProfile> {
  const res = await api.post<AgentProfile>("/agents/register", data);
  return res.data;
}

export async function getAgentByUser(userId: number): Promise<AgentProfile> {
  const res = await api.get<AgentProfile>(`/agents/byUser/${userId}`);
  return res.data;
}

export async function getAgent(agentId: number): Promise<AgentProfile> {
  const res = await api.get<AgentProfile>(`/agents/${agentId}`);
  return res.data;
}

export async function updateAgent(agentId: number, data: Partial<AgentProfile>): Promise<AgentProfile> {
  const res = await api.put<AgentProfile>(`/agents/${agentId}`, data);
  return res.data;
}
