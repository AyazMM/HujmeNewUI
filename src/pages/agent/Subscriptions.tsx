import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../../context/AuthContext";
import { getAgentByUser } from "../../services/agent.service";
import { getAgentSubscription, getSubscriptionHistory, getSubscriptions } from "../../services/subscription.service";
import { formatPrice } from "../../lib/utils";
import "../../styles/agent-pages.css";

function UsageBar({ used, limit, label }) {
  const pct = typeof limit === "number" ? Math.min((used / limit) * 100, 100) : 30;
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 6 }}>
        <span style={{ fontWeight: 500, color: "var(--g700)" }}>{label}</span>
        <span style={{ color: "var(--g500)", fontSize: 13 }}>{used} / {typeof limit === "number" ? limit.toLocaleString() : "∞"}</span>
      </div>
      <div style={{ height: 8, background: "var(--g100)", borderRadius: 4, overflow: "hidden" }}>
        <div style={{ height: "100%", background: "var(--mid)", borderRadius: 4, width: pct + "%", transition: "width .4s" }} />
      </div>
    </div>
  );
}

export default function Subscriptions(){
  const { user } = useAuth();

  const { data: agentData } = useQuery({
    queryKey: ["agent-by-user", user?.userId],
    queryFn: () => getAgentByUser(user!.userId),
    enabled: !!user?.userId,
  });

  const agentId = agentData?.agentId;

  const { data: activeSubs } = useQuery({
    queryKey: ["agent-sub", agentId],
    queryFn: () => getAgentSubscription(agentId!),
    enabled: !!agentId,
  });

  const { data: subHistory } = useQuery({
    queryKey: ["sub-history", agentId],
    queryFn: () => getSubscriptionHistory(agentId!),
    enabled: !!agentId,
  });

  // Fetch plan definitions so we can resolve names / limits from subscriptionId
  const { data: plans } = useQuery({
    queryKey: ["subscriptions"],
    queryFn: getSubscriptions,
  });

  // Build a lookup from subscriptionId -> plan definition
  const planMap = new Map((plans ?? []).map(p => [p.subscriptionId, p]));

  // Derive the active subscription (first active entry from API, or fallback)
  const activeSub = activeSubs?.find(s => s.isActive);
  const activePlanDef = activeSub ? planMap.get(activeSub.subscriptionId) : undefined;

  // Hardcoded fallbacks
  const fallbackPlan = { name: "Premium", price: 15000, packages: 352, start: "23/03/2026", end: "23/03/2027" };
  const fallbackUsage = { pkg: { used: 16, limit: fallbackPlan.packages }, seats: { used: 1305, limit: 10000 } };
  const fallbackHistory = [{ name: "Premium", pkgLimit: 16, seatLimit: 500, price: 15000, start: "2026-03-23", end: "2027-03-23", status: "Active", pkgUsed: 374, seatUsed: 5185 }];

  // Map API data to the shape the template expects, falling back to hardcoded values
  const plan = activeSub && activePlanDef
    ? {
        name: activePlanDef.subscriptionName,
        price: activePlanDef.price,
        packages: activePlanDef.maxPackages,
        start: new Date(activeSub.startDate).toLocaleDateString("en-GB"),
        end: new Date(activeSub.endDate).toLocaleDateString("en-GB"),
      }
    : fallbackPlan;

  const usage = activeSub && activePlanDef
    ? {
        pkg: { used: activeSub.packagesUsed, limit: activePlanDef.maxPackages },
        seats: { used: activeSub.seatsUsed, limit: activePlanDef.seatLimit },
      }
    : fallbackUsage;

  const history = subHistory && subHistory.length > 0
    ? subHistory.map(h => {
        const def = planMap.get(h.subscriptionId);
        return {
          name: def?.subscriptionName ?? "—",
          pkgLimit: def?.maxPackages ?? 0,
          seatLimit: def?.seatLimit ?? 0,
          price: def?.price ?? 0,
          start: h.startDate,
          end: h.endDate,
          status: h.isActive ? "Active" : "Expired",
          pkgUsed: h.packagesUsed,
          seatUsed: h.seatsUsed,
        };
      })
    : fallbackHistory;

  return(<>
    <div className="u-ph">
      <div><div className="u-pt">Subscriptions</div><div className="u-ps">Manage your subscription plan and usage.</div></div>
      <button className="u-btn u-btn-p u-btn-md">Renew plan</button>
    </div>

    <div className="su-card">
      <div style={{marginBottom:20}}><span className="u-bdg u-bdg-ok"><span className="u-bdg-dot"/>Active subscription</span></div>
      <div className="su-plan">
        <div className="su-stat"><div className="su-stat-val" style={{color:"var(--mid)"}}>{formatPrice(plan.price)}</div><div className="su-stat-lb">Plan price</div></div>
        <div className="su-stat"><div className="su-stat-val">{plan.packages}</div><div className="su-stat-lb">Package limit</div></div>
        <div className="su-stat"><div className="su-stat-val">{plan.start}</div><div className="su-stat-lb">Start date</div></div>
        <div className="su-stat"><div className="su-stat-val">{plan.end}</div><div className="su-stat-lb">End date</div></div>
      </div>
    </div>

    <div className="su-card">
      <div style={{fontSize:16,fontWeight:600,color:"var(--g900)",marginBottom:20}}>Usage</div>
      <UsageBar used={usage.pkg.used} limit={usage.pkg.limit} label="Package usage"/>
      <UsageBar used={usage.seats.used} limit={usage.seats.limit} label="Seat usage"/>
    </div>

    <div className="su-card">
      <div className="u-sec">Usage history</div>
      <div style={{overflowX:"auto"}}>
        <table className="u-tbl">
          <thead><tr><th>Plan</th><th>Pkg limit</th><th>Seat limit</th><th>Price</th><th>Start</th><th>End</th><th>Status</th><th>Pkg used</th><th>Seat used</th></tr></thead>
          <tbody>{history.map((h,i)=>(
            <tr key={i}><td style={{fontWeight:600,color:"var(--g900)"}}>{h.name}</td><td>{h.pkgLimit}</td><td>{h.seatLimit}</td><td>{formatPrice(h.price)}</td><td>{h.start}</td><td>{h.end}</td><td><span className="u-bdg u-bdg-ok"><span className="u-bdg-dot"/>{h.status}</span></td><td>{h.pkgUsed}</td><td>{h.seatUsed}</td></tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  </>);
}
