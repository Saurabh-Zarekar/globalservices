import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Logo from "@/components/Logo";
import { LogOut, Mail, Phone, MapPin, Loader2 } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const AdminLogin = ({ onAuth }) => {
  const [passcode, setPasscode] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${API}/admin/verify`, { passcode });
      localStorage.setItem("gas_admin", passcode);
      onAuth(passcode);
      toast.success("Welcome back!");
    } catch {
      toast.error("Invalid passcode");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center p-6" data-testid="admin-login-page">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-10"><Logo /></div>
        <form onSubmit={submit} className="bg-white rounded-3xl border border-[#0B2046]/10 p-8 shadow-xl">
          <div className="text-xs tracking-[0.25em] uppercase font-bold text-[#C88A24]">Staff only</div>
          <h1 className="font-display text-3xl font-semibold text-[#0B2046] mt-2">Admin access</h1>
          <p className="text-sm text-[#4A5568] mt-2">Enter passcode to view inquiries.</p>

          <div className="mt-6 space-y-2">
            <Label htmlFor="passcode" className="text-sm text-[#0B2046]">Passcode</Label>
            <Input
              id="passcode"
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              className="h-12 rounded-xl border-[#0B2046]/15 focus-visible:ring-[#C88A24]"
              data-testid="admin-passcode-input"
              required
            />
          </div>
          <Button
            type="submit"
            disabled={loading}
            className="mt-6 w-full bg-[#0B2046] hover:bg-[#16346B] h-12 rounded-full"
            data-testid="admin-login-button"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Access dashboard"}
          </Button>
        </form>
      </div>
    </div>
  );
};

const Admin = () => {
  const [passcode, setPasscode] = useState(() => localStorage.getItem("gas_admin") || "");
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);

  const fetchInquiries = async (pc) => {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/inquiries`, { headers: { "X-Admin-Passcode": pc } });
      setInquiries(res.data);
    } catch (err) {
      if (err?.response?.status === 401) {
        localStorage.removeItem("gas_admin");
        setPasscode("");
        toast.error("Session expired");
      } else {
        toast.error("Failed to load inquiries");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (passcode) fetchInquiries(passcode);
  }, [passcode]);

  const updateStatus = async (id, status) => {
    try {
      await axios.patch(`${API}/inquiries/${id}/status?status=${status}`, null, {
        headers: { "X-Admin-Passcode": passcode },
      });
      setInquiries((arr) => arr.map((x) => (x.id === id ? { ...x, status } : x)));
      setSelected((s) => (s && s.id === id ? { ...s, status } : s));
      toast.success("Status updated");
    } catch {
      toast.error("Failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("gas_admin");
    setPasscode("");
  };

  if (!passcode) return <AdminLogin onAuth={setPasscode} />;

  const statusColor = (s) =>
    s === "new" ? "bg-[#C88A24]/15 text-[#A87016]" :
    s === "contacted" ? "bg-[#0B2046]/10 text-[#0B2046]" :
    "bg-green-100 text-green-800";

  return (
    <div className="min-h-screen bg-[#FDFBF7]" data-testid="admin-dashboard">
      <header className="bg-white border-b border-[#0B2046]/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <Logo />
          <Button variant="outline" onClick={logout} className="rounded-full border-[#0B2046]/20" data-testid="admin-logout-button">
            <LogOut className="h-4 w-4 mr-2" /> Logout
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs tracking-[0.25em] uppercase font-bold text-[#C88A24]">Dashboard</div>
            <h1 className="font-display text-4xl font-semibold text-[#0B2046] mt-2">Student inquiries</h1>
            <p className="text-sm text-[#4A5568] mt-2">
              {inquiries.length} total · {inquiries.filter((i) => i.status === "new").length} new
            </p>
          </div>
          <Button onClick={() => fetchInquiries(passcode)} className="bg-[#0B2046] hover:bg-[#16346B] rounded-full" data-testid="admin-refresh-button">
            Refresh
          </Button>
        </div>

        <div className="bg-white rounded-3xl border border-[#0B2046]/10 overflow-hidden shadow-sm" data-testid="leads-table">
          {loading ? (
            <div className="p-12 flex justify-center text-[#4A5568]">
              <Loader2 className="h-6 w-6 animate-spin" />
            </div>
          ) : inquiries.length === 0 ? (
            <div className="p-12 text-center text-[#4A5568]">No inquiries yet.</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Program</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>City</TableHead>
                  <TableHead>Year</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Received</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inquiries.map((i) => (
                  <TableRow
                    key={i.id}
                    className="cursor-pointer hover:bg-[#F3F0E9]/50"
                    onClick={() => setSelected(i)}
                    data-testid={`lead-row-${i.id}`}
                  >
                    <TableCell className="font-medium text-[#0B2046]">{i.name}</TableCell>
                    <TableCell>{i.program}</TableCell>
                    <TableCell className="text-sm">{i.phone}</TableCell>
                    <TableCell className="text-sm">{i.city}</TableCell>
                    <TableCell className="text-sm">{i.target_year}</TableCell>
                    <TableCell>
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusColor(i.status)}`}>
                        {i.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-xs text-[#4A5568]">
                      {new Date(i.created_at).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </main>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-2xl">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-2xl text-[#0B2046]">{selected.name}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-2" data-testid="lead-detail-modal">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[#C88A24] font-bold mb-1">Program</div>
                    <div className="text-[#0B2046] font-medium">{selected.program}</div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[#C88A24] font-bold mb-1">Target Year</div>
                    <div className="text-[#0B2046] font-medium">{selected.target_year}</div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[#C88A24] font-bold mb-1">Qualification</div>
                    <div className="text-[#0B2046] font-medium">{selected.qualification}</div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[#C88A24] font-bold mb-1">City</div>
                    <div className="text-[#0B2046] font-medium">{selected.city}</div>
                  </div>
                </div>
                <div className="space-y-2 border-t border-[#0B2046]/10 pt-4">
                  <a href={`tel:${selected.phone}`} className="flex items-center gap-2 text-sm text-[#0B2046] hover:text-[#C88A24]">
                    <Phone className="h-4 w-4" /> {selected.phone}
                  </a>
                  <a href={`mailto:${selected.email}`} className="flex items-center gap-2 text-sm text-[#0B2046] hover:text-[#C88A24] break-all">
                    <Mail className="h-4 w-4" /> {selected.email}
                  </a>
                </div>
                {selected.message && (
                  <div className="border-t border-[#0B2046]/10 pt-4">
                    <div className="text-xs uppercase tracking-wider text-[#C88A24] font-bold mb-2">Message</div>
                    <p className="text-sm text-[#4A5568] leading-relaxed">{selected.message}</p>
                  </div>
                )}
                <div className="flex flex-wrap gap-2 border-t border-[#0B2046]/10 pt-4">
                  {["new", "contacted", "closed"].map((s) => (
                    <Button
                      key={s}
                      variant={selected.status === s ? "default" : "outline"}
                      size="sm"
                      onClick={() => updateStatus(selected.id, s)}
                      className={selected.status === s ? "bg-[#0B2046] rounded-full" : "rounded-full border-[#0B2046]/20"}
                      data-testid={`lead-status-${s}-button`}
                    >
                      Mark {s}
                    </Button>
                  ))}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Admin;
