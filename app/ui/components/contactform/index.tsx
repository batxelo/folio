"use client"

import { FC, useState } from 'react';
import { contactformProps } from './contactform.types';

const ContactForm: FC<contactformProps> = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');
    const [website, setWebsite] = useState('');
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus('submitting');
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, subject, message, website }),
            });
            if (res.ok) {
                setStatus('success');
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    };

    return (
        <section id="contact" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
            <h2 className="text-2xl font-bold mb-2">Get in touch</h2>
            <p className="mb-8 text-sm">Fill out the form below and I&apos;ll get back to you.</p>

            {status === 'success' ? (
                <p className="text-(--accent)">Message sent. I&apos;ll get back to you soon.</p>
            ) : (
                <>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-xl">
                        {/* Hidden honeypot — bots fill this, humans don't */}
                        <input
                            type="text"
                            name="website"
                            value={website}
                            onChange={(e) => setWebsite(e.target.value)}
                            className="hidden"
                            tabIndex={-1}
                            autoComplete="off"
                            aria-hidden="true"
                        />

                        <div className="flex flex-col gap-1">
                            <label htmlFor="name" className="text-sm font-medium">Name</label>
                            <input
                                id="name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                maxLength={100}
                                className="bg-transparent border border-white/20 rounded px-3 py-2 text-sm focus:outline-none focus:border-(--accent) focus:ring-1 focus:ring-(--accent)"
                            />
                        </div>

                        <div className="flex flex-col gap-1">
                            <label htmlFor="email" className="text-sm font-medium">Email</label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                maxLength={254}
                                className="bg-transparent border border-white/20 rounded px-3 py-2 text-sm focus:outline-none focus:border-(--accent) focus:ring-1 focus:ring-(--accent)"
                            />
                        </div>

                        <div className="flex flex-col gap-1">
                            <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                            <input
                                id="subject"
                                type="text"
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                required
                                maxLength={200}
                                className="bg-transparent border border-white/20 rounded px-3 py-2 text-sm focus:outline-none focus:border-(--accent) focus:ring-1 focus:ring-(--accent)"
                            />
                        </div>

                        <div className="flex flex-col gap-1">
                            <label htmlFor="message" className="text-sm font-medium">Message</label>
                            <textarea
                                id="message"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                required
                                rows={5}
                                maxLength={5000}
                                className="bg-transparent border border-white/20 rounded px-3 py-2 text-sm focus:outline-none focus:border-(--accent) focus:ring-1 focus:ring-(--accent) resize-none"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'submitting'}
                            className="self-start px-6 py-2 rounded text-sm font-medium bg-(--accent) hover:bg-(--accent-hover) disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                        >
                            {status === 'submitting' ? 'Sending…' : 'Send'}
                        </button>
                    </form>

                    {status === 'error' && (
                        <p className="mt-4 text-sm text-red-400">Something went wrong. Please try again.</p>
                    )}
                </>
            )}
        </section>
    );
};

export default ContactForm;
