import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useQuery } from "@tanstack/react-query";
import { signup } from "../../services/auth.service";
import { sendEmailOtp, verifyEmailOtp } from "../../services/otp.service";
import { registerAgent } from "../../services/agent.service";
import {
  getCountries,
  getStatesByCountry,
  getCitiesByState,
} from "../../services/lookup.service";
import "../../styles/agent-pages.css";

export default function AgentRegister() {
  const go = useNavigate();
  const [step, setStep] = useState(1);

  /* ── step-1 extra state ── */
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [signedUpUserId, setSignedUpUserId] = useState<number | null>(null);

  /* ── step-2 location IDs ── */
  const [countryId, setCountryId] = useState<number>(1); // default India
  const [stateId, setStateId] = useState<number | null>(null);
  const [cityId, setCityId] = useState<number | null>(null);

  /* ── form fields ── */
  const [f, sF] = useState({
    fn: "",
    ln: "",
    email: "",
    mobile: "",
    otp: "",
    pw: "",
    cpw: "",
    agency: "",
    contact: "",
    aemail: "",
    aphone: "",
    addr: "",
    exp: "",
  });
  const s =
    (k: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      sF((p) => ({ ...p, [k]: e.target.value }));

  /* ── lookup queries ── */
  const { data: countries = [] } = useQuery({
    queryKey: ["countries"],
    queryFn: getCountries,
  });

  const { data: states = [] } = useQuery({
    queryKey: ["states", countryId],
    queryFn: () => getStatesByCountry(countryId),
    enabled: !!countryId,
  });

  const { data: cities = [] } = useQuery({
    queryKey: ["cities", stateId],
    queryFn: () => getCitiesByState(stateId!),
    enabled: !!stateId,
  });

  /* ── Send OTP handler ── */
  async function handleSendOtp() {
    if (!f.email) {
      toast.error("Enter your email first");
      return;
    }
    try {
      await sendEmailOtp(f.email);
      setOtpSent(true);
      toast.success("OTP sent to your email");
    } catch {
      toast.error("Failed to send OTP");
    }
  }

  /* ── Step 1 submit ── */
  async function handleStep1(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (f.pw !== f.cpw) {
      setError("Passwords do not match");
      toast.error("Passwords do not match");
      return;
    }

    setIsSubmitting(true);
    try {
      /* verify OTP if user entered one */
      if (f.otp) {
        const otpRes = await verifyEmailOtp(f.email, f.otp);
        if (!otpRes.success) {
          toast.error(otpRes.message || "Invalid OTP");
          setIsSubmitting(false);
          return;
        }
        setOtpVerified(true);
      }

      /* signup */
      const res = await signup({
        firstName: f.fn,
        lastName: f.ln,
        email: f.email,
        phone: f.mobile,
        password: f.pw,
        role: "AGENT",
      });

      setSignedUpUserId(res.userId);
      toast.success(res.message || "Account created");
      setStep(2);
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message || (err as Error)?.message || "Signup failed";
      setError(msg);
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  }

  /* ── Step 2 submit ── */
  async function handleStep2(e: React.FormEvent) {
    e.preventDefault();

    if (!signedUpUserId) {
      toast.error("Missing user ID. Please go back and sign up again.");
      return;
    }
    if (!stateId || !cityId) {
      toast.error("Please select state and city");
      return;
    }

    setIsSubmitting(true);
    try {
      await registerAgent({
        userId: signedUpUserId,
        agencyName: f.agency,
        contactPerson: f.contact,
        agencyEmail: f.aemail,
        agencyPhone: f.aphone,
        address: f.addr,
        stateId,
        cityId,
        experience: f.exp,
      });
      toast.success("Registration complete!");
      go("/agent/login");
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } }; message?: string };
      const msg = axiosErr.response?.data?.message || axiosErr.message || "Registration failed";
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <div className="rp">
        {/* ── left brand panel ── */}
        <div className="rp-side">
          <div className="rp-slogo">
            <div className="rp-sm">H</div>
            <span className="rp-sw">Hujme</span>
          </div>
          <h2 className="rp-st">
            Join as a
            <br />
            Travel Agent
          </h2>
          <p className="rp-ss">
            Partner with us to offer your Hajj &amp; Umrah packages to thousands
            of pilgrims.
          </p>
          {[
            ["Reach More Customers", "Get discovered by 10,000+ pilgrims"],
            ["Easy Management", "List & manage packages in minutes"],
            ["Secure Payments", "Deposits directly to your bank"],
            ["24/7 Support", "Dedicated support for agencies"],
          ].map(([t, d]) => (
            <div className="rp-b" key={t}>
              <div className="rp-bc">
                <svg viewBox="0 0 24 24">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
              <div className="rp-bt">
                <strong>{t}</strong>
                {d}
              </div>
            </div>
          ))}
        </div>

        {/* ── right form panel ── */}
        <div className="rp-r">
          <div className="rp-card">
            {/* step indicator */}
            <div className="rp-steps">
              <div className="rp-si">
                <div className={`rp-sc ${step > 1 ? "done" : "on"}`}>
                  {step > 1 ? "\u2713" : "1"}
                </div>
                <span className="rp-sl on">Account</span>
              </div>
              <div className={`rp-sln ${step >= 2 ? "done" : ""}`} />
              <div className="rp-si">
                <div className={`rp-sc ${step >= 2 ? "on" : "off"}`}>2</div>
                <span className={`rp-sl ${step >= 2 ? "on" : "off"}`}>
                  Agency Info
                </span>
              </div>
            </div>

            {/* ────── STEP 1 ────── */}
            {step === 1 && (
              <form onSubmit={handleStep1}>
                <h2 className="rp-ti">Create your account</h2>
                <p className="rp-su">
                  Start by setting up your login credentials.
                </p>

                {error && (
                  <p style={{ color: "#ef4444", fontSize: 14, margin: "0 0 12px" }}>
                    {error}
                  </p>
                )}

                <div className="rp-row c2">
                  <div>
                    <label className="rp-lb">
                      First name <span className="rq">*</span>
                    </label>
                    <input
                      className="rp-in"
                      placeholder="First name"
                      value={f.fn}
                      onChange={s("fn")}
                      required
                    />
                  </div>
                  <div>
                    <label className="rp-lb">
                      Last name <span className="rq">*</span>
                    </label>
                    <input
                      className="rp-in"
                      placeholder="Last name"
                      value={f.ln}
                      onChange={s("ln")}
                      required
                    />
                  </div>
                </div>

                <div className="rp-row">
                  <div>
                    <label className="rp-lb">
                      Email <span className="rq">*</span>
                    </label>
                    <div className="rp-otp">
                      <input
                        type="email"
                        className="rp-in"
                        placeholder="you@agency.com"
                        value={f.email}
                        onChange={s("email")}
                        required
                      />
                      <button
                        type="button"
                        className="rp-obtn"
                        onClick={handleSendOtp}
                      >
                        {otpSent ? "Resend" : "Send OTP"}
                      </button>
                    </div>
                  </div>
                </div>

                {otpSent && (
                  <div className="rp-row">
                    <div>
                      <label className="rp-lb">OTP</label>
                      <input
                        className="rp-in"
                        placeholder="6-digit OTP"
                        maxLength={6}
                        value={f.otp}
                        onChange={s("otp")}
                      />
                      {otpVerified && (
                        <span style={{ color: "#22c55e", fontSize: 13 }}>
                          Verified
                        </span>
                      )}
                    </div>
                  </div>
                )}

                <div className="rp-row">
                  <div>
                    <label className="rp-lb">
                      Mobile <span className="rq">*</span>
                    </label>
                    <input
                      className="rp-in"
                      placeholder="10-digit mobile"
                      maxLength={10}
                      value={f.mobile}
                      onChange={s("mobile")}
                      required
                    />
                  </div>
                </div>

                <div className="rp-row c2">
                  <div>
                    <label className="rp-lb">
                      Password <span className="rq">*</span>
                    </label>
                    <input
                      type="password"
                      className="rp-in"
                      placeholder="Create password"
                      value={f.pw}
                      onChange={s("pw")}
                      required
                    />
                  </div>
                  <div>
                    <label className="rp-lb">
                      Confirm <span className="rq">*</span>
                    </label>
                    <input
                      type="password"
                      className="rp-in"
                      placeholder="Confirm"
                      value={f.cpw}
                      onChange={s("cpw")}
                      required
                    />
                  </div>
                </div>

                <div className="rp-acts">
                  <div />
                  <button
                    type="submit"
                    className="rp-next"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Please wait..." : "Continue"}
                  </button>
                </div>
                <div className="rp-link">
                  Already have an account?{" "}
                  <Link to="/agent/login">Log in</Link>
                </div>
              </form>
            )}

            {/* ────── STEP 2 ────── */}
            {step === 2 && (
              <form onSubmit={handleStep2}>
                <h2 className="rp-ti">Agency information</h2>
                <p className="rp-su">Tell us about your travel agency.</p>

                <div className="rp-sec">Basic details</div>
                <div className="rp-row c2">
                  <div>
                    <label className="rp-lb">
                      Agency name <span className="rq">*</span>
                    </label>
                    <input
                      className="rp-in"
                      placeholder="Your agency"
                      value={f.agency}
                      onChange={s("agency")}
                      required
                    />
                  </div>
                  <div>
                    <label className="rp-lb">
                      Contact person <span className="rq">*</span>
                    </label>
                    <input
                      className="rp-in"
                      placeholder="Owner / Manager"
                      value={f.contact}
                      onChange={s("contact")}
                      required
                    />
                  </div>
                </div>
                <div className="rp-row c2">
                  <div>
                    <label className="rp-lb">Agency email</label>
                    <input
                      type="email"
                      className="rp-in"
                      placeholder="agency@example.com"
                      value={f.aemail}
                      onChange={s("aemail")}
                    />
                  </div>
                  <div>
                    <label className="rp-lb">
                      Agency phone <span className="rq">*</span>
                    </label>
                    <input
                      className="rp-in"
                      placeholder="+91 XXXXX XXXXX"
                      value={f.aphone}
                      onChange={s("aphone")}
                      required
                    />
                  </div>
                </div>

                <div className="rp-sec">Location</div>
                <div className="rp-row">
                  <div>
                    <label className="rp-lb">Business address</label>
                    <input
                      className="rp-in"
                      placeholder="Street address"
                      value={f.addr}
                      onChange={s("addr")}
                    />
                  </div>
                </div>
                <div className="rp-row c2">
                  <div>
                    <label className="rp-lb">Country</label>
                    <select
                      className="rp-sel"
                      value={countryId}
                      onChange={(e) => {
                        setCountryId(Number(e.target.value));
                        setStateId(null);
                        setCityId(null);
                      }}
                    >
                      {countries.map((c) => (
                        <option key={c.countryId} value={c.countryId}>
                          {c.countryName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="rp-row c2">
                  <div>
                    <label className="rp-lb">
                      State <span className="rq">*</span>
                    </label>
                    <select
                      className="rp-sel"
                      value={stateId ?? ""}
                      onChange={(e) => {
                        setStateId(Number(e.target.value));
                        setCityId(null);
                      }}
                      required
                    >
                      <option value="">Select</option>
                      {states.map((st) => (
                        <option key={st.stateId} value={st.stateId}>
                          {st.stateName}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="rp-lb">
                      City <span className="rq">*</span>
                    </label>
                    <select
                      className="rp-sel"
                      value={cityId ?? ""}
                      onChange={(e) => setCityId(Number(e.target.value))}
                      required
                      disabled={!stateId}
                    >
                      <option value="">Select</option>
                      {cities.map((ct) => (
                        <option key={ct.cityId} value={ct.cityId}>
                          {ct.cityName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="rp-row">
                  <div>
                    <label className="rp-lb">Experience</label>
                    <select
                      className="rp-sel"
                      value={f.exp}
                      onChange={s("exp")}
                    >
                      <option value="">Select</option>
                      <option>Less than 1 year</option>
                      <option>1-3 years</option>
                      <option>3-5 years</option>
                      <option>5-10 years</option>
                      <option>10+ years</option>
                    </select>
                  </div>
                </div>

                <div className="rp-acts">
                  <button
                    type="button"
                    className="rp-back"
                    onClick={() => setStep(1)}
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="rp-next"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Please wait..." : "Create account"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
