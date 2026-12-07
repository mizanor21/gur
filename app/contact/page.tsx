"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { useStore } from "@/lib/store";

const FAQS = [
  {
    q: "How do I know my gur is genuinely seasonal and unadulterated?",
    a: "We source strictly during the winter harvest window in small batches and publish honest batch characteristics—natural amber-to-chestnut color variation, gentle crystalline fracture in Patali, and fresh palm aroma. Exact partner grove sheets and any lab certifications will be linked once confirmed by the owner.",
  },
  {
    q: "How much is delivery across Dhaka and outside Dhaka?",
    a: "Dhaka Metro is ৳ 70 (24–48 hrs), Dhaka Suburbs ৳ 100 (2–3 days), and Outside Dhaka nationwide ৳ 130 (2–4 working days). Orders of ৳ 1,500 or above receive complimentary standard delivery.",
  },
  {
    q: "Can I pay Cash on Delivery (COD) or via bKash / Nagad?",
    a: "Yes. Cash on Delivery is available nationwide. At checkout you can also choose bKash, Nagad, or SSLCommerz card/wallet payment (payment gateway credentials to be connected by the owner prior to live launch).",
  },
  {
    q: "How should I store Jhola Gur and Patali Gur after delivery?",
    a: "Keep Patali Gur in a dry, airtight glass jar and refrigerate once winter temperatures warm up. Refrigerate Jhola Gur immediately after opening and always use a completely dry spoon.",
  },
  {
    q: "Do you take corporate or family wedding winter gift orders?",
    a: "Yes! Use the form below or message us on WhatsApp with your pack count and delivery dates so Gombard can reserve a fresh batch for you.",
  },
];

export default function ContactPage() {
  const { settings, submitContactForm, locale } = useStore();
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Order & Delivery Question");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    submitContactForm({ name, phone, email, subject, message });
    setSubmitted(true);
    setName("");
    setPhone("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="max-w-2xl border-b border-hairline pb-8">
        <h1 className="font-serif text-4xl sm:text-5xl text-forest">
          {locale === "bn" ? "যোগাযোগ ও সাধারণ প্রশ্ন" : "Contact & FAQ"}
        </h1>
        <p className="mt-3 text-base text-muted">
          Questions about a harvest batch, delivery to your district, or gift boxes? Reach Gombard directly on WhatsApp, phone, or the message form below.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Direct Channels + FAQ */}
        <div className="lg:col-span-6 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href={settings.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm border border-hairline bg-soft-white p-5 hover:border-forest transition-colors"
            >
              <MessageCircle className="h-5 w-5 text-jaggery mb-3" />
              <p className="font-serif text-base font-bold text-forest">
                WhatsApp Support
              </p>
              <p className="mt-1 text-xs text-muted">
                Fastest for order confirmation & delivery photos
              </p>
              <p className="mt-2 text-xs font-semibold text-forest tabular-nums">
                {settings.supportPhone}
              </p>
            </a>

            <div className="rounded-sm border border-hairline bg-soft-white p-5">
              <Phone className="h-5 w-5 text-jaggery mb-3" />
              <p className="font-serif text-base font-bold text-forest">
                Phone & Email
              </p>
              <p className="mt-1 text-xs text-muted">
                Sat – Thu, 10:00 AM – 8:00 PM (BST)
              </p>
              <p className="mt-2 text-xs font-semibold text-forest">
                {settings.supportEmail}
              </p>
            </div>
          </div>

          <div className="rounded-sm border border-hairline bg-linen/70 p-4 flex items-start gap-3 text-xs text-muted">
            <MapPin className="h-4 w-4 text-jaggery mt-0.5 shrink-0" />
            <p>
              <strong className="text-forest">Dispatch Hub:</strong> Dhaka, Bangladesh (exact studio/pickup address and live hotline number to be confirmed by owner before launch).
            </p>
          </div>

          {/* Accordion FAQ */}
          <div>
            <h2 className="font-serif text-2xl text-forest mb-4">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-hairline border-y border-hairline">
              {FAQS.map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={item.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? -1 : idx)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="font-medium text-sm sm:text-base text-forest">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-jaggery transition-transform ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {open && (
                      <p className="mt-3 text-sm text-muted leading-relaxed pr-6">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Contact Form */}
        <div className="lg:col-span-6">
          <div className="rounded-sm border border-hairline bg-soft-white p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-forest">Send us a note</h2>
            <p className="mt-1.5 text-sm text-muted">
              Every message is logged directly for the Gombard support team.
            </p>

            {submitted && (
              <div className="mt-5 rounded-sm border border-success/30 bg-success/10 p-4 flex items-start gap-3 text-sm text-forest">
                <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Thank you for writing to us.</p>
                  <p className="text-xs text-muted mt-0.5">
                    Your inquiry has been recorded. We will contact you by phone or WhatsApp soon.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-forest mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-sm border border-hairline bg-cream px-3.5 py-3 text-sm text-charcoal focus:border-jaggery focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-forest mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="017XX-XXXXXX"
                    className="w-full rounded-sm border border-hairline bg-cream px-3.5 py-3 text-sm text-charcoal focus:border-jaggery focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-forest mb-1.5">
                    Email (optional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-sm border border-hairline bg-cream px-3.5 py-3 text-sm text-charcoal focus:border-jaggery focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-forest mb-1.5">
                  Topic
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-sm border border-hairline bg-cream px-3.5 py-3 text-sm text-charcoal focus:border-jaggery focus:outline-none"
                >
                  <option>Order & Delivery Question</option>
                  <option>Product & Storage Guidance</option>
                  <option>Bulk / Corporate Winter Gifting</option>
                  <option>Wholesale or Partnership with Gombard</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-forest mb-1.5">
                  Message *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help?"
                  className="w-full rounded-sm border border-hairline bg-cream px-3.5 py-3 text-sm text-charcoal focus:border-jaggery focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-forest px-6 py-3.5 text-sm font-semibold text-cream hover:bg-forest-hover transition-colors"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-hairline flex items-center gap-2 text-xs text-muted">
              <Mail className="h-4 w-4 text-jaggery shrink-0" />
              <span>Direct email: {settings.supportEmail}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
