import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Mail, Phone, MapPin, Send, ShieldCheck, MessageSquare } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useAdminStore } from '../store/useAdminStore';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { motion } from 'framer-motion';

const contactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Enter a valid email address.' }),
  subject: z.string().min(4, { message: 'Subject must be at least 4 characters.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});
type ContactFormValues = z.infer<typeof contactSchema>;

export const ContactSection: React.FC = () => {
  const { addToast } = useAppStore();
  const { cmsContent } = useAdminStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'contact_messages'), {
        ...data,
        timestamp: new Date().toISOString(),
      });
      setIsSubmitting(false);
      addToast('Message sent! We\'ll get back to you shortly.', 'success');
      reset();
    } catch (err) {
      setIsSubmitting(false);
      addToast('Failed to send. Please try again.', 'error');
      console.error(err);
    }
  };

  const contactInfo = [
    { icon: <Mail className="w-4 h-4" />, label: 'Email Us', value: cmsContent.contactEmail || 'support@rahi.security', href: `mailto:${cmsContent.contactEmail || 'support@rahi.security'}`, color: 'text-brand-amber bg-brand-amber/8 border-brand-amber/20' },
    { icon: <Phone className="w-4 h-4" />, label: 'Call Us', value: cmsContent.contactPhone || '+91 98765 43210', href: `tel:${cmsContent.contactPhone || '+919876543210'}`, color: 'text-brand-emerald bg-brand-emerald/8 border-brand-emerald/20' },
    { icon: <MapPin className="w-4 h-4" />, label: 'Headquarters', value: cmsContent.contactAddress || 'Vasant Kunj, New Delhi, India', href: null, color: 'text-brand-blue-glow bg-brand-blue/8 border-brand-blue/20' },
  ];

  const inputClass = (hasError: boolean) =>
    `w-full bg-zinc-900 border rounded-xl py-3 px-4 text-sm text-white placeholder-zinc-600 focus:outline-none transition-all ${
      hasError
        ? 'border-brand-danger/50 focus:border-brand-danger/70 focus:ring-1 focus:ring-brand-danger/30'
        : 'border-zinc-800 focus:border-brand-amber/40 focus:ring-1 focus:ring-brand-amber/20 hover:border-zinc-700'
    }`;

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-80 h-80 rounded-full bg-brand-amber/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center gap-5"
        >
          <span className="section-badge-indigo">Get In Touch</span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            Talk to Our{' '}
            <span className="text-gradient-amber">Security Team</span>
          </h2>
          <p className="text-zinc-400 text-base leading-relaxed">
            Questions about fleet orders, custom stickers, or dealer programs? We respond within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-5xl mx-auto items-start">
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-4">
              {contactInfo.map((info, idx) => (
                <div
                  key={idx}
                  className="flex gap-4 items-start p-4 bg-zinc-900 border border-zinc-800 rounded-2xl hover:border-zinc-700 transition-all group"
                >
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 ${info.color} group-hover:scale-105 transition-transform`}>
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-0.5">{info.label}</p>
                    {info.href ? (
                      <a href={info.href} className="text-sm font-semibold text-white hover:text-brand-amber transition-colors">
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-white">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Trust badge */}
            <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center gap-3">
              <div className="p-2.5 bg-brand-emerald/8 border border-brand-emerald/20 rounded-xl text-brand-emerald flex-shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">End-to-End Encrypted</p>
                <p className="text-xs text-zinc-500 mt-0.5">Your message is transmitted and stored securely via TLS 1.3.</p>
              </div>
            </div>

            {/* Response time */}
            <div className="p-4 bg-brand-amber/4 border border-brand-amber/15 rounded-2xl flex items-center gap-3">
              <div className="p-2.5 bg-brand-amber/10 border border-brand-amber/20 rounded-xl text-brand-amber flex-shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Average Response: &lt; 4 Hours</p>
                <p className="text-xs text-zinc-500 mt-0.5">Mon–Sat, 9 AM – 8 PM IST</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-7 md:p-8 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-amber/25 to-transparent" />

              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Your Name</label>
                    <input type="text" placeholder="Rahul Sen" {...register('name')} className={inputClass(!!errors.name)} />
                    {errors.name && <span className="text-[10px] text-brand-danger font-semibold">{errors.name.message}</span>}
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Email Address</label>
                    <input type="email" placeholder="rahul@example.com" {...register('email')} className={inputClass(!!errors.email)} />
                    {errors.email && <span className="text-[10px] text-brand-danger font-semibold">{errors.email.message}</span>}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Subject</label>
                  <input type="text" placeholder="Bulk order pricing query" {...register('subject')} className={inputClass(!!errors.subject)} />
                  {errors.subject && <span className="text-[10px] text-brand-danger font-semibold">{errors.subject.message}</span>}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Message</label>
                  <textarea
                    placeholder="Describe your query in detail..."
                    {...register('message')}
                    rows={5}
                    className={`${inputClass(!!errors.message)} resize-none`}
                  />
                  {errors.message && <span className="text-[10px] text-brand-danger font-semibold">{errors.message.message}</span>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full py-4 text-sm rounded-2xl flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
