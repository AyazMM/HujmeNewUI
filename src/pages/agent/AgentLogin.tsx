import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useFormState } from "../../hooks/useFormState";
import { useAuth } from "../../context/AuthContext";
import "../../styles/agent-pages.css";

export default function AgentLogin() {
  const go = useNavigate();
  const { login } = useAuth();
  const [f, s] = useFormState({ email: "", pw: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    try {
      await login({ email: f.email, password: f.pw });
      toast.success("Welcome back!");
      go("/agent/dashboard");
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string; errorMessage?: string } } };
      const message =
        axiosErr.response?.data?.message ||
        axiosErr.response?.data?.errorMessage ||
        "Login failed";
      setError(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="lp">
        <div className="lp-side">
          <div className="lp-slogo"><div className="lp-sm">H</div><span className="lp-sw">Hujme</span></div>
          <div className="lp-content">
            <h2 className="lp-st">Grow your travel<br/>agency with Hujme</h2>
            <p className="lp-ss">Reach thousands of pilgrims searching for trusted Hajj & Umrah packages.</p>
            {[["Reach More Customers","Get discovered by 10,000+ active pilgrims"],["Easy Package Management","List and manage packages with an intuitive dashboard"],["Booking Dashboard","Track bookings, documents, and traveler details"],["24/7 Agent Support","Dedicated support available around the clock"]].map(([t,d])=>(
              <div className="lp-b" key={t}><div className="lp-bc"><svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg></div><div className="lp-bt"><strong>{t}</strong>{d}</div></div>
            ))}
          </div>
          <div className="lp-quote">
            <p className="lp-qt">"Hujme helped us reach 3x more pilgrims in our first month. The dashboard is incredibly easy to use."</p>
            <p className="lp-qa"><strong>Ahmed Khan</strong> — Al-Baraka Travel, Mumbai</p>
          </div>
        </div>
        <div className="lp-r"><div className="lp-card">
          <h1 className="lp-ti">Log in</h1>
          <p className="lp-su">Welcome back! Please enter your details.</p>
          <form onSubmit={handleSubmit}>
            <div className="lp-g"><label className="lp-lb">Email</label><input type="email" className="lp-in" placeholder="Enter your email" value={f.email} onChange={s("email")} required/></div>
            <div className="lp-g"><label className="lp-lb">Password</label><input type="password" className="lp-in" placeholder="••••••••" value={f.pw} onChange={s("pw")} required/><a href="#" className="lp-fg">Forgot password?</a></div>
            <button type="submit" className="lp-btn" disabled={isSubmitting}>
              {isSubmitting ? "Signing in..." : "Sign in"}
            </button>
          </form>
          {error && <p className="lp-err" style={{ color: "#ef4444", fontSize: "0.875rem", marginTop: "0.75rem", textAlign: "center" }}>{error}</p>}
          <div className="lp-foot">Don't have an account? <Link to="/agent/register">Sign up</Link></div>
        </div></div>
      </div>
    </>
  );
}
