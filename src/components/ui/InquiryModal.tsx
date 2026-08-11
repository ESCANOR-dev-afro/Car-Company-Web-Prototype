"use client";

import { useState } from "react";
import { X, CheckCircle, ShieldCheck } from "lucide-react";
import { Vehicle, formatPrice } from "@/data/vehicles";

interface InquiryModalProps {
  vehicle: Vehicle | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function InquiryModal({
  vehicle,
  isOpen,
  onClose,
}: InquiryModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  if (!isOpen || !vehicle) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg-primary/90 backdrop-blur-xl transition-opacity duration-300">
      <div className="relative w-full max-w-xl bg-bg-elevated border border-border-default p-8 md:p-10 rounded-sm shadow-2xl overflow-hidden">
        {/* Close Button */}
        <button
          onClick={handleReset}
          className="absolute top-6 right-6 text-text-muted hover:text-text-primary transition-colors p-1"
          aria-label="Close modal"
        >
          <X className="w-6 h-6" />
        </button>

        {!submitted ? (
          <div>
            <p className="text-overline text-accent-gold mb-2">
              Private Viewing Request
            </p>
            <h3 className="text-2xl font-light text-text-primary mb-1">
              {vehicle.brand} {vehicle.model}
            </h3>
            <p className="text-body-sm text-text-secondary mb-6">
              {vehicle.year} • {vehicle.category} • {formatPrice(vehicle.price)}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-overline text-text-muted mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Chief Alexander Adeleke"
                  className="w-full bg-bg-surface border border-border-subtle px-4 py-3 text-body-sm text-text-primary focus:border-accent-gold outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-overline text-text-muted mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full bg-bg-surface border border-border-subtle px-4 py-3 text-body-sm text-text-primary focus:border-accent-gold outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-overline text-text-muted mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234 800 000 0000"
                    className="w-full bg-bg-surface border border-border-subtle px-4 py-3 text-body-sm text-text-primary focus:border-accent-gold outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-overline text-text-muted mb-1.5">
                  Special Requests / Preferred Date
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Schedule a private showroom viewing or request tailored specs..."
                  className="w-full bg-bg-surface border border-border-subtle px-4 py-3 text-body-sm text-text-primary focus:border-accent-gold outline-none transition-colors resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-text-muted text-xs">
                  <ShieldCheck className="w-4 h-4 text-accent-gold" />
                  <span>Confidential Advisory</span>
                </div>

                <button
                  type="submit"
                  className="border border-accent-gold bg-accent-gold text-bg-primary px-7 py-3 text-caption tracking-widest hover:bg-accent-gold-light transition-all cursor-pointer font-medium"
                >
                  Submit Inquiry
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-8">
            <CheckCircle className="w-16 h-16 text-accent-gold mx-auto mb-4 stroke-1" />
            <h3 className="text-2xl font-light text-text-primary mb-3">
              Inquiry Received
            </h3>
            <p className="text-body-sm text-text-secondary max-w-md mx-auto mb-6">
              Thank you, <span className="text-text-primary font-medium">{name}</span>. A private client advisor for the{" "}
              <span className="text-accent-gold">{vehicle.brand} {vehicle.model}</span> will reach out shortly.
            </p>
            <button
              onClick={handleReset}
              className="border border-border-default text-text-primary px-8 py-3 text-caption hover:border-accent-gold transition-colors"
            >
              Close Window
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
