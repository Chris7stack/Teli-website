import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Mail, Clock, Copy, Check, ArrowUpRight } from 'lucide-react';

const CONTACT_EMAIL = 'info@teli-global.org';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <div className="pt-32 pb-24 bg-slate-50 min-h-screen font-sans">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-primary bg-brand-primary/5 px-4 py-1.5 rounded-full inline-block mb-4">
            Connect With Us
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-slate-900 mb-6">Get in Touch</h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Have questions about our Leadership Programs or want to discuss a strategic partnership? 
            Reach out directly to our team by email.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* Side Panel: Information Column (1/3 Width) */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-8">
              <h3 className="text-xl font-serif font-bold text-slate-900 border-b border-slate-100 pb-4">Office Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-brand-primary/5 p-3 rounded-xl text-brand-primary shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-800 mb-1">Our Location</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      TELI Global Headquarters<br />
                      9544 Cresta Drive<br />
                      Los Angeles, CA 90035
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-brand-primary/5 p-3 rounded-xl text-brand-primary shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-800 mb-1">General Inquiries</h4>
                    <p className="text-slate-500 text-xs">
                      <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-brand-primary hover:underline transition-colors font-medium">
                        {CONTACT_EMAIL}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-brand-primary/5 p-3 rounded-xl text-brand-primary shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-800 mb-1">Operation Hours</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      Monday – Friday<br />
                      9:00 AM – 5:00 PM Pacific Time
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Email Contact Card (2/3 Width) */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden"
            >
              <div className="bg-slate-900 px-6 py-5 md:px-10 flex items-center gap-4 border-b border-slate-800">
                <div className="w-10 h-10 rounded-xl bg-brand-accent/15 flex items-center justify-center text-brand-accent">
                  <Mail size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Direct Email Contact</h3>
                  <p className="text-[11px] text-slate-400">Connect with TELI Executive Leadership</p>
                </div>
              </div>

              <div className="p-8 md:p-12 space-y-8">
                <div className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900">
                    Email Us Directly
                  </h2>
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-2xl">
                    For inquiries regarding the TELI Leadership Fellows cohort, institutional partnerships, or custom leadership solutions, please send an email to our team directly.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0">
                      <Mail size={22} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Official Email Address</p>
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="text-lg md:text-xl font-bold text-brand-primary hover:underline break-all"
                      >
                        {CONTACT_EMAIL}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check size={14} className="text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        Copy Email
                      </>
                    )}
                  </button>
                </div>

                <div className="pt-2">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="btn-primary inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 text-sm font-bold shadow-md shadow-brand-primary/10"
                  >
                    Send Email to {CONTACT_EMAIL}
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}

