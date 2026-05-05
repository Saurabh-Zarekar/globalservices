import React, { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Loader2, CheckCircle2 } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const programs = ["Engineering (CET/JEE)", "Medical (NEET)", "MBA / PGDM", "Undergraduate (UG)", "Postgraduate (PG)", "Other"];
const qualifications = ["10th", "12th Science", "12th Commerce", "12th Arts", "Graduation", "Post Graduation", "Diploma", "Other"];
const years = ["2025", "2026", "2027"];

const initial = {
  name: "",
  email: "",
  phone: "",
  city: "",
  qualification: "",
  program: "",
  target_year: "2025",
  message: "",
};

const InquiryForm = () => {
  const [form, setForm] = useState(initial);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.city || !form.qualification || !form.program) {
      toast.error("Please fill all required fields.");
      return;
    }
    setSubmitting(true);
    try {
      await axios.post(`${API}/inquiries`, form);
      setDone(true);
      toast.success("Inquiry received! Our counsellor will reach out shortly.");
      setForm(initial);
    } catch (err) {
      const detail = err?.response?.data?.detail;
      toast.error(typeof detail === "string" ? detail : "Could not submit. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      id="inquiry"
      className="relative bg-white rounded-3xl border border-[#0B2046]/10 shadow-xl p-7 lg:p-10"
      data-testid="inquiry-form-card"
    >
      <div className="text-xs tracking-[0.25em] uppercase font-bold text-[#C88A24]">Free counselling</div>
      <h3 className="font-display text-3xl lg:text-4xl font-semibold text-[#0B2046] mt-3 leading-tight">
        Tell us about you.
        <br />
        <span className="italic font-light text-[#0B2046]/70">We'll reply the same day.</span>
      </h3>

      {done ? (
        <div
          className="mt-10 rounded-2xl bg-[#EAF1F8] border border-[#C88A24]/30 p-8 text-center"
          data-testid="inquiry-success-message"
        >
          <CheckCircle2 className="h-12 w-12 mx-auto text-[#C88A24]" strokeWidth={1.6} />
          <div className="font-display text-2xl text-[#0B2046] mt-4">Inquiry submitted</div>
          <p className="text-[#4A5568] mt-2">
            Thank you! A counsellor from GlobalAdmissionService will call you within a few hours.
          </p>
          <Button
            variant="outline"
            onClick={() => setDone(false)}
            className="mt-6 border-[#0B2046]/20"
            data-testid="inquiry-submit-another"
          >
            Submit another
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5" data-testid="inquiry-form">
          <div className="space-y-1.5">
            <Label htmlFor="name" className="text-sm font-medium text-[#0B2046]">Full name *</Label>
            <Input
              id="name"
              placeholder="Rahul Patil"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              className="h-12 rounded-xl border-[#0B2046]/15 focus-visible:ring-[#C88A24]"
              data-testid="inquiry-name-input"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="email" className="text-sm font-medium text-[#0B2046]">Email *</Label>
            <Input
              id="email"
              type="email"
              placeholder="rahul@example.com"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              className="h-12 rounded-xl border-[#0B2046]/15 focus-visible:ring-[#C88A24]"
              data-testid="inquiry-email-input"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="phone" className="text-sm font-medium text-[#0B2046]">Phone (WhatsApp preferred) *</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+91 98xxxxxxxx"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              className="h-12 rounded-xl border-[#0B2046]/15 focus-visible:ring-[#C88A24]"
              data-testid="inquiry-phone-input"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="city" className="text-sm font-medium text-[#0B2046]">City *</Label>
            <Input
              id="city"
              placeholder="Pune"
              value={form.city}
              onChange={(e) => update("city", e.target.value)}
              className="h-12 rounded-xl border-[#0B2046]/15 focus-visible:ring-[#C88A24]"
              data-testid="inquiry-city-input"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-[#0B2046]">Current Qualification *</Label>
            <Select value={form.qualification} onValueChange={(v) => update("qualification", v)}>
              <SelectTrigger className="h-12 rounded-xl border-[#0B2046]/15 focus:ring-[#C88A24]" data-testid="inquiry-qualification-select">
                <SelectValue placeholder="Select qualification" />
              </SelectTrigger>
              <SelectContent>
                {qualifications.map((q) => (
                  <SelectItem key={q} value={q} data-testid={`qualification-option-${q.toLowerCase().replace(/\s+/g, "-")}`}>{q}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-[#0B2046]">Interested Program *</Label>
            <Select value={form.program} onValueChange={(v) => update("program", v)}>
              <SelectTrigger className="h-12 rounded-xl border-[#0B2046]/15 focus:ring-[#C88A24]" data-testid="inquiry-program-select">
                <SelectValue placeholder="Select program" />
              </SelectTrigger>
              <SelectContent>
                {programs.map((p) => (
                  <SelectItem key={p} value={p} data-testid={`program-option-${p.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>{p}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-[#0B2046]">Target Admission Year</Label>
            <Select value={form.target_year} onValueChange={(v) => update("target_year", v)}>
              <SelectTrigger className="h-12 rounded-xl border-[#0B2046]/15 focus:ring-[#C88A24]" data-testid="inquiry-year-select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {years.map((y) => (
                  <SelectItem key={y} value={y} data-testid={`year-option-${y}`}>{y}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="md:col-span-2 space-y-1.5">
            <Label htmlFor="message" className="text-sm font-medium text-[#0B2046]">Tell us your goals (optional)</Label>
            <Textarea
              id="message"
              rows={4}
              placeholder="Entrance exam scores, preferred branch, college preferences..."
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              className="rounded-xl border-[#0B2046]/15 focus-visible:ring-[#C88A24]"
              data-testid="inquiry-message-input"
            />
          </div>
          <div className="md:col-span-2 flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between mt-2">
            <p className="text-xs text-[#4A5568] leading-relaxed max-w-md">
              By submitting, you agree we may contact you via phone, WhatsApp, or email with admission guidance.
              We never share your details with third parties.
            </p>
            <Button
              type="submit"
              disabled={submitting}
              className="bg-[#C88A24] hover:bg-[#A87016] text-white font-medium rounded-full px-8 h-12 shrink-0"
              data-testid="inquiry-submit-button"
            >
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting
                </>
              ) : (
                "Submit Inquiry"
              )}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};

export default InquiryForm;
