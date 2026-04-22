import api from "../lib/api";
import type { Subscription, AgentSubscription } from "../types/api";

export async function getSubscriptions(): Promise<Subscription[]> {
  const res = await api.get<Subscription[]>("/subscriptions");
  return res.data;
}

export async function getAgentSubscription(agentId: number): Promise<AgentSubscription[]> {
  const res = await api.get<AgentSubscription[]>(`/agent-subscriptions/byAgent/${agentId}`);
  return res.data;
}

export async function getSubscriptionHistory(agentId: number): Promise<AgentSubscription[]> {
  const res = await api.get<AgentSubscription[]>(`/agent-subscriptions/history/${agentId}`);
  return res.data;
}

export async function subscribe(data: {
  agentId: number;
  subscriptionId: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
}): Promise<AgentSubscription> {
  const res = await api.post<AgentSubscription>("/agent-subscriptions", data);
  return res.data;
}
