import { type FormEvent, useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { WhatsAppIcon } from './Icons';

export function ContactSection() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;
    setSubmittedName(name.trim());
    setName('');
    setContact('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="scroll-mt-[4.5rem] min-h-[calc(100vh-9.5rem)] py-4 px-6 lg:px-12 max-w-7xl 2xl:max-w-[1400px] mx-auto flex flex-col justify-center"
    >
      <div className="rounded-3xl bg-gradient-to-br from-white via-slate-50 to-blue-50/70 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 text-slate-900 dark:text-white p-8 sm:p-12 lg:p-16 border border-slate-200/90 dark:border-slate-800 shadow-xl dark:shadow-2xl relative overflow-hidden transition-colors duration-300">
        {/* Decorative Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 dark:bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs sm:text-sm uppercase tracking-widest font-extrabold text-blue-600 dark:text-blue-400">
              Mari Berkolaborasi
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-slate-900 dark:text-white [text-wrap:balance]">
              Punya Ide Proyek atau Kebutuhan Web?
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
              Terbuka untuk peluang kerja full-time, magang, maupun kolaborasi pengembangan aplikasi web. Jangan ragu untuk mendiskusikan kebutuhan sistem Anda dari tahap perancangan hingga deployment ke production.
            </p>

            {/* Quick Contacts List */}
            <div className="space-y-4 pt-2">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white hover:bg-emerald-50/60 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 shadow-sm transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                  <WhatsAppIcon className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                    Chat WhatsApp Langsung
                  </span>
                  <span className="font-bold text-base sm:text-lg text-slate-900 dark:text-white tabular-nums">
                    {PROFILE.whatsappNumber}
                  </span>
                </div>
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white hover:bg-blue-50/60 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 shadow-sm transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                    Kirim Email
                  </span>
                  <span className="font-bold text-base sm:text-lg text-slate-900 dark:text-white break-all">
                    {PROFILE.email}
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Contact Form Box */}
          <div className="lg:col-span-6">
            <div className="p-8 rounded-2xl bg-white/95 dark:bg-white/10 backdrop-blur-xl border border-slate-200 dark:border-white/15 shadow-lg transition-colors duration-300">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-2">
                Kirim Pesan Cepat
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-300 mb-6 leading-relaxed">
                Kirimkan pesan singkat atau detail proyek Anda untuk segera terhubung dengan saya.
              </p>

              {submittedName && (
                <div
                  role="status"
                  className="mb-5 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/70 flex items-start gap-3 text-emerald-800 dark:text-emerald-200"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-sm leading-relaxed">
                    <strong className="block font-bold text-base mb-0.5">
                      Terima kasih, {submittedName}!
                    </strong>
                    <span>
                      Pesan Anda telah tercatat. Saya akan segera menghubungi Anda kembali.
                    </span>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Masukkan nama Anda..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm sm:text-base focus:outline-none focus:border-blue-500 transition-colors"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-info"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2"
                  >
                    Email atau Kontak WhatsApp
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="nama@email.com / +62..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm sm:text-base focus:outline-none focus:border-blue-500 transition-colors"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2"
                  >
                    Deskripsi Proyek / Pesan
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan rencana proyek web, posisi yang ditawarkan, atau pesan Anda di sini..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm sm:text-base focus:outline-none focus:border-blue-500 transition-colors"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 text-white font-bold text-sm sm:text-base shadow-lg hover:shadow-blue-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <span>Kirim Pesan Sekarang</span>
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
                    <path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
