import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setFormState({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="pt-24 pb-16 min-h-screen bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl font-bold tracking-tighter mb-6"
          >
            Get in Touch
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-500 text-lg md:text-xl max-w-2xl mx-auto"
          >
            We'd love to hear from you. Whether you have a question about our products, a partnership inquiry, or just want to say hello.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-24">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1 space-y-10"
          >
            <div>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-red-50 text-[#FF0000] rounded-full flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Phone Support</h4>
                    <p className="text-zinc-500 text-sm mb-1">Mon-Fri, 9am - 6pm EST</p>
                    <a href="tel:1-800-438-2653" className="text-lg font-medium hover:text-[#FF0000] transition-colors">1-800-GET-COKE</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-red-50 text-[#FF0000] rounded-full flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Email Us</h4>
                    <p className="text-zinc-500 text-sm mb-1">We'll respond within 24 hours</p>
                    <a href="mailto:support@coca-cola.com" className="text-lg font-medium hover:text-[#FF0000] transition-colors">support@coca-cola.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-red-50 text-[#FF0000] rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Headquarters</h4>
                    <p className="text-zinc-500 text-sm leading-relaxed">
                      The Coca-Cola Company<br />
                      1 Coca-Cola Plaza<br />
                      Atlanta, GA 30313
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-zinc-50 p-8 rounded-3xl border border-zinc-100">
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-[#FF0000]" /> FAQ
              </h4>
              <p className="text-zinc-500 text-sm mb-6 leading-relaxed">
                Find quick answers to common questions about our products, ingredients, and company policies.
              </p>
              <button className="w-full py-3 border-2 border-zinc-900 text-zinc-900 rounded-full font-bold uppercase tracking-wide hover:bg-zinc-900 hover:text-white transition-colors text-sm">
                Visit Help Center
              </button>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2"
          >
            <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-xl border border-zinc-100 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-[#FF0000]" />
              
              <h3 className="text-3xl font-bold mb-8">Send us a message</h3>
              
              {status === 'success' ? (
                <div className="bg-green-50 text-green-800 p-8 rounded-2xl text-center flex flex-col items-center justify-center h-64">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="text-2xl font-bold mb-2">Message Sent!</h4>
                  <p className="text-green-700">Thank you for reaching out. We'll get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-bold text-zinc-700 uppercase tracking-wide">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formState.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border-2 border-zinc-200 focus:outline-none focus:border-[#FF0000] focus:ring-4 focus:ring-red-100 transition-all bg-zinc-50 focus:bg-white"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-bold text-zinc-700 uppercase tracking-wide">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formState.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border-2 border-zinc-200 focus:outline-none focus:border-[#FF0000] focus:ring-4 focus:ring-red-100 transition-all bg-zinc-50 focus:bg-white"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-bold text-zinc-700 uppercase tracking-wide">Subject</label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={formState.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-zinc-200 focus:outline-none focus:border-[#FF0000] focus:ring-4 focus:ring-red-100 transition-all bg-zinc-50 focus:bg-white appearance-none"
                    >
                      <option value="" disabled>Select a topic</option>
                      <option value="product">Product Inquiry</option>
                      <option value="order">Order Support</option>
                      <option value="partnership">Partnership</option>
                      <option value="feedback">General Feedback</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-bold text-zinc-700 uppercase tracking-wide">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formState.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-zinc-200 focus:outline-none focus:border-[#FF0000] focus:ring-4 focus:ring-red-100 transition-all bg-zinc-50 focus:bg-white resize-none"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full bg-[#FF0000] text-white py-4 rounded-xl font-bold uppercase tracking-wide hover:bg-red-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-70 shadow-lg hover:shadow-xl hover:-translate-y-1 transform duration-200"
                  >
                    {status === 'submitting' ? (
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
