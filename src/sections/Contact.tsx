import { useState } from 'react';
import { Phone, Mail, MessageCircle, MapPin, Send, Headphones } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

const channels = [
  { icon: Phone, title: 'Call Us', value: '+1 (800) 666-2827', sub: 'Mon - Sun, 24/7' },
  { icon: Mail, title: 'Email Us', value: 'support@novamart.com', sub: 'Reply within 2 hours' },
  { icon: MessageCircle, title: 'Live Chat', value: 'Start a chat', sub: 'Average wait: 30 sec' },
  { icon: Headphones, title: 'Help Center', value: 'Browse guides', sub: '500+ articles' },
];

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section className="py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="We're here to help"
          title="Get in Touch"
          subtitle="Our customer support team is available 24/7 to assist with orders, returns, and anything in between."
        />

        <div className="mt-12 grid lg:grid-cols-2 gap-8">
          {/* Channels + map */}
          <Reveal>
            <div className="grid sm:grid-cols-2 gap-4">
              {channels.map((c) => (
                <div key={c.title} className="card p-5 flex items-start gap-3 hover:shadow-glow transition">
                  <div className="grid place-items-center h-11 w-11 rounded-xl bg-royal-50 dark:bg-royal-500/10 text-royal-600 dark:text-royal-400 shrink-0">
                    <c.icon size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-slate-100">{c.title}</p>
                    <p className="text-sm text-royal-600 dark:text-royal-400 font-medium">{c.value}</p>
                    <p className="text-xs text-slate-400">{c.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 card overflow-hidden">
              <iframe
                title="NovaMart HQ"
                className="w-full h-56 grayscale-[0.3] dark:grayscale dark:opacity-80"
                loading="lazy"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-74.02,40.70,-73.98,40.72&layer=mapnik&marker=40.71,-74.00"
              />
              <div className="p-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <MapPin size={16} className="text-royal-600" /> 1 Market Street, New York, NY 10004
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
                setTimeout(() => setSent(false), 4000);
                (e.target as HTMLFormElement).reset();
              }}
              className="card p-6 sm:p-8 space-y-4"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Full Name" name="name" placeholder="Jane Doe" />
                <Field label="Email" name="email" type="email" placeholder="jane@example.com" />
              </div>
              <Field label="Subject" name="subject" placeholder="How can we help?" />
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5">Message</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Tell us more..."
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-4 py-3 text-sm outline-none focus:border-royal-400 focus:ring-2 focus:ring-royal-100 dark:focus:ring-royal-500/20 transition resize-none"
                />
              </div>
              <button type="submit" className="btn-primary w-full">
                {sent ? 'Message Sent!' : 'Send Message'} <Send size={16} />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = 'text', placeholder }: { label: string; name: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5">{label}</label>
      <input
        required
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-4 py-3 text-sm outline-none focus:border-royal-400 focus:ring-2 focus:ring-royal-100 dark:focus:ring-royal-500/20 transition"
      />
    </div>
  );
}
