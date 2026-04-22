/* eslint-disable react-refresh/only-export-components */
import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { Icons } from "../../lib/icons";
import { useAuth } from "../../context/AuthContext";
import "../../styles/agent.css";

/**
 * Agent icon aliases — maps short names used across agent pages
 * to the shared Icons map. Prefer using Icons directly in new code.
 */
export const UiIcons = {
  Pkg:     Icons.Pkg,
  Book:    Icons.Book,
  Doc:     Icons.Doc,
  User:    Icons.User,
  Bank:    Icons.Bank,
  Clock:   Icons.Clock,
  Chart:   Icons.BarChart,
  Gear:    Icons.Gear,
  Image:   Icons.Img,
  Logout:  Icons.Logout,
  Menu:    Icons.Menu,
  X:       Icons.X,
  Plus:    Icons.Plus,
  Search:  Icons.Search,
  Eye:     Icons.Eye,
  Edit:    Icons.Edit,
  Trash:   Icons.Trash,
  Copy:    Icons.Copy,
  Bell:    Icons.Bell,
  ChevD:   Icons.ChevronDown,
  ChevR:   Icons.ChevRight,
  Check:   Icons.Check,
  Upload:  Icons.Upload,
  DlLoad:  Icons.Download,
  Send:    Icons.Send,
  Msg:     Icons.Msg,
  Map:     Icons.MapPin,
};

const NAV = [
  { label: "Packages",      to: "/agent/dashboard",      Ic: UiIcons.Pkg },
  { label: "Bookings",      to: "/agent/bookings",       Ic: UiIcons.Book },
  { label: "Notifications", to: "/agent/notifications",  Ic: UiIcons.Bell, badge: 3 },
  { label: "Documents",     to: "/agent/documents",      Ic: UiIcons.Doc },
  { label: "Profile",       to: "/agent/profile",        Ic: UiIcons.User },
  { label: "Bank Accounts", to: "/agent/bank-accounts",  Ic: UiIcons.Bank },
  { label: "Subscriptions", to: "/agent/subscriptions",  Ic: UiIcons.Clock },
  { label: "Analytics",     to: "/agent/analytics",      Ic: UiIcons.Chart },
  { sep: true },
  { label: "Config",        to: "/agent/config",         Ic: UiIcons.Gear },
  { label: "Media Gallery", to: "/agent/media",          Ic: UiIcons.Image },
];

export default function AgentLayout() {
  const loc = useLocation();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const initials = (user?.firstName?.[0] ?? "") + (user?.lastName?.[0] ?? "");
  const displayName = user ? `${user.firstName} ${user.lastName}` : "Agent";

  const active = (p) => loc.pathname === p || (p !== "/agent/dashboard" && loc.pathname.startsWith(p + "/")) || (p === "/agent/dashboard" && (loc.pathname === "/agent/dashboard" || loc.pathname.startsWith("/agent/packages")));

  return (
    <>
      <div className="al">
        <div className={`ao ${open?"show":""}`} onClick={()=>setOpen(false)}/>

        <aside className={`as ${open?"open":""}`}>
          <div className="as-logo">
            <div className="as-mark">H</div>
            <span className="as-word">Huj<span>me</span></span>
          </div>

          <div className="as-search">
            <div className="as-search-in">
              <UiIcons.Search size={15}/>
              <span className="as-search-txt">Search</span>
              <span className="as-search-kbd">⌘K</span>
            </div>
          </div>

          <nav className="as-nav">
            {NAV.map((item, i) =>
              item.sep ? <div className="as-sep" key={`sep-${i}`}/> : (
                <Link key={item.to} to={item.to} className={`as-item ${active(item.to)?"on":""}`} onClick={()=>setOpen(false)}>
                  <item.Ic size={18}/>{item.label}
                  {item.badge && <span className="as-badge-count">{item.badge}</span>}
                </Link>
              )
            )}
          </nav>

          <div className="as-foot">
            <div className="as-av">{initials || "AG"}</div>
            <div className="as-uinfo">
              <div className="as-uname">{displayName}</div>
              <div className="as-uemail">{user?.role || "Agent"}</div>
            </div>
            <button className="as-outbtn" onClick={()=>logout()} title="Logout">
              <UiIcons.Logout size={16}/>
            </button>
          </div>
        </aside>

        <main className="am">
          <header className="at">
            <button className="at-ham" onClick={()=>setOpen(true)}><UiIcons.Menu size={18}/></button>
            <div className="at-right">
              <Link to="/agent/notifications" className="at-bell"><UiIcons.Bell size={18}/><span className="at-bell-dot"/></Link>
              <div className="at-user">
                <div className="at-uav">{initials || "AG"}</div>
                <span className="at-uname">{displayName}</span>
              </div>
            </div>
          </header>
          <div className="ac"><Outlet/></div>
        </main>
      </div>
    </>
  );
}
