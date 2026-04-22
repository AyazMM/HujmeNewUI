import { useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import { getUser, updateUser } from "../../services/user.service";
import { getAgentByUser, updateAgent } from "../../services/agent.service";
import { useFormState } from "../../hooks/useFormState";
import "../../styles/agent-pages.css";

export default function Profile() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  /* ── queries ── */
  const {
    data: userProfile,
    isLoading: userLoading,
  } = useQuery({
    queryKey: ["user", user?.userId],
    queryFn: () => getUser(user!.userId),
    enabled: !!user?.userId,
  });

  const {
    data: agentProfile,
    isLoading: agentLoading,
  } = useQuery({
    queryKey: ["agent-by-user", user?.userId],
    queryFn: () => getAgentByUser(user!.userId),
    enabled: !!user?.userId,
  });

  /* ── form state ── */
  const [acc, sa, setAcc] = useFormState({
    fn: "",
    ln: "",
    email: "",
    mobile: "",
    pw: "",
    cpw: "",
  });

  const [ag, sg, setAg] = useFormState({
    agency: "",
    contact: "",
    aemail: "",
    aphone: "",
    addr: "",
    state: "",
    city: "",
    exp: "",
  });

  /* ── populate forms when data arrives ── */
  useEffect(() => {
    if (userProfile) {
      setAcc((prev: typeof acc) => ({
        ...prev,
        fn: userProfile.firstName ?? "",
        ln: userProfile.lastName ?? "",
        email: userProfile.email ?? "",
        mobile: userProfile.phone ?? "",
      }));
    }
  }, [userProfile, setAcc]);

  useEffect(() => {
    if (agentProfile) {
      setAg((prev: typeof ag) => ({
        ...prev,
        agency: agentProfile.agencyName ?? "",
        contact: agentProfile.contactPerson ?? "",
        aemail: agentProfile.agencyEmail ?? "",
        aphone: agentProfile.agencyPhone ?? "",
        addr: agentProfile.address ?? "",
        state: String(agentProfile.stateId ?? ""),
        city: String(agentProfile.cityId ?? ""),
        exp: agentProfile.experience ?? "",
      }));
    }
  }, [agentProfile, setAg]);

  /* ── mutations ── */
  const updateUserMutation = useMutation({
    mutationFn: (data: Parameters<typeof updateUser>[1]) =>
      updateUser(user!.userId, data),
    onSuccess: () => {
      toast.success("Account updated");
      queryClient.invalidateQueries({ queryKey: ["user", user?.userId] });
    },
    onError: (err: Error) => {
      toast.error(err.message || "Failed to update account");
    },
  });

  const updateAgentMutation = useMutation({
    mutationFn: (data: Parameters<typeof updateAgent>[1]) =>
      updateAgent(agentProfile!.agentId, data),
    onSuccess: () => {
      toast.success("Agency details saved");
      queryClient.invalidateQueries({ queryKey: ["agent-by-user", user?.userId] });
    },
    onError: (err: Error) => {
      toast.error(err.message || "Failed to save agency details");
    },
  });

  /* ── handlers ── */
  const handleAccountSubmit = () => {
    updateUserMutation.mutate({
      firstName: acc.fn,
      lastName: acc.ln,
      email: acc.email,
      phone: acc.mobile,
      ...(acc.pw ? { password: acc.pw } : {}),
    });
  };

  const handleAgencySubmit = () => {
    updateAgentMutation.mutate({
      agencyName: ag.agency,
      contactPerson: ag.contact,
      agencyEmail: ag.aemail,
      agencyPhone: ag.aphone,
      address: ag.addr,
      stateId: Number(ag.state) || 0,
      cityId: Number(ag.city) || 0,
      experience: ag.exp,
    });
  };

  /* ── loading state ── */
  if (userLoading || agentLoading) {
    return <div style={{ padding: 32 }}>Loading...</div>;
  }

  return (
    <>
      <div className="u-ph">
        <div>
          <div className="u-pt">Profile settings</div>
          <div className="u-ps">Manage your personal information and account settings.</div>
        </div>
      </div>

      <div className="pr-sec">
        <div className="pr-sec-h">Account details</div>
        <div className="u-fr c2">
          <div><label className="u-lb">First name</label><input className="u-in" value={acc.fn} onChange={sa("fn")} /></div>
          <div><label className="u-lb">Last name</label><input className="u-in" value={acc.ln} onChange={sa("ln")} /></div>
        </div>
        <div className="u-fr c2">
          <div><label className="u-lb">Email address</label><input className="u-in" type="email" value={acc.email} onChange={sa("email")} /></div>
          <div><label className="u-lb">Mobile number</label><input className="u-in" value={acc.mobile} onChange={sa("mobile")} /></div>
        </div>
        <div className="u-fr c2">
          <div><label className="u-lb">Password</label><input className="u-in" type="password" placeholder="Enter new password" value={acc.pw} onChange={sa("pw")} /></div>
          <div><label className="u-lb">Confirm password</label><input className="u-in" type="password" placeholder="Confirm password" value={acc.cpw} onChange={sa("cpw")} /></div>
        </div>
        <button
          className="u-btn u-btn-p u-btn-md"
          style={{ marginTop: 4 }}
          disabled={updateUserMutation.isPending}
          onClick={handleAccountSubmit}
        >
          {updateUserMutation.isPending ? "Updating..." : "Update account"}
        </button>
      </div>

      <div className="pr-sec">
        <div className="pr-sec-h">Agency information</div>
        <div className="u-fr c2">
          <div><label className="u-lb">Agency name</label><input className="u-in" value={ag.agency} onChange={sg("agency")} /></div>
          <div><label className="u-lb">Contact person</label><input className="u-in" value={ag.contact} onChange={sg("contact")} /></div>
        </div>
        <div className="u-fr c2">
          <div><label className="u-lb">Agency email</label><input className="u-in" type="email" value={ag.aemail} onChange={sg("aemail")} /></div>
          <div><label className="u-lb">Agency phone</label><input className="u-in" value={ag.aphone} onChange={sg("aphone")} /></div>
        </div>
        <div className="u-fr">
          <div><label className="u-lb">Business address</label><textarea className="u-ta" rows={2} value={ag.addr} onChange={sg("addr")} /></div>
        </div>
        <div className="u-fr c2">
          <div><label className="u-lb">State</label><input className="u-in" value={ag.state} onChange={sg("state")} /></div>
          <div><label className="u-lb">City</label><input className="u-in" value={ag.city} onChange={sg("city")} /></div>
        </div>
        <div className="u-fr">
          <div><label className="u-lb">Experience / certificate</label><input className="u-in" value={ag.exp} onChange={sg("exp")} /></div>
        </div>
        <button
          className="u-btn u-btn-p u-btn-md"
          style={{ marginTop: 4 }}
          disabled={updateAgentMutation.isPending}
          onClick={handleAgencySubmit}
        >
          {updateAgentMutation.isPending ? "Saving..." : "Save changes"}
        </button>
      </div>
    </>
  );
}
