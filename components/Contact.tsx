import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, Loader2, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [formState, setFormState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const formEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formEndpoint) {
      setErrorMessage('Endpoint Formspree belum dikonfigurasi.');
      setFormState('error');
      return;
    }

    const formData = new FormData(e.currentTarget);
    setErrorMessage(null);
    setFormState('loading');

    try {
      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      setFormState('success');
      e.currentTarget.reset();
      setTimeout(() => setFormState('idle'), 3000);
    } catch (error) {
      console.error('Failed to submit contact form', error);
      setFormState('error');
      setErrorMessage('Gagal mengirim pesan. Silakan coba lagi.');
    }
  };

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-accent-cyan font-mono mb-4 block">04. {t('contact.next')}</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">{t('contact.title')}</h2>
          <p className="text-gray-400 text-lg mb-12 max-w-xl mx-auto">
            {t('contact.desc')}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 text-left bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm">
            <div>
              <h3 className="text-xl font-bold text-white mb-4">{t('contact.info')}</h3>
              <div className="space-y-4">
                <a href="mailto:ilhambustomi55@gmail.com" className="flex items-center text-gray-400 hover:text-accent-cyan transition-colors">
                  <Mail className="mr-3 text-accent-cyan" size={20} />
                  <span>ilhambustomi55@gmail.com</span>
                </a>
                <div className="flex items-center text-gray-400">
                  <MapPin className="mr-3 text-accent-cyan" size={20} />
                  <span>Jakarta, Indonesia (Remote Available)</span>
                </div>
              </div>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <input required type="text" placeholder={t('contact.form.name')} className="bg-black/40 border border-white/10 rounded p-3 text-white focus:border-accent-cyan outline-none transition-colors" />
                <input required type="email" placeholder={t('contact.form.email')} className="bg-black/40 border border-white/10 rounded p-3 text-white focus:border-accent-cyan outline-none transition-colors" />
              </div>
              <textarea required placeholder={t('contact.form.message')} rows={4} className="w-full bg-black/40 border border-white/10 rounded p-3 text-white focus:border-accent-cyan outline-none transition-colors"></textarea>

              <button
                disabled={formState === 'loading' || formState === 'success'}
                className={`w-full py-3 rounded font-bold transition-all flex items-center justify-center ${formState === 'success'
                  ? 'bg-green-500/20 text-green-400 border border-green-500'
                  : 'bg-accent-cyan/10 text-accent-cyan border border-accent-cyan hover:bg-accent-cyan hover:text-black'
                  }`}
              >
                {formState === 'idle' && (
                  <>
                    <Send size={18} className="mr-2" /> {t('contact.btn.send')}
                  </>
                )}
                {formState === 'loading' && (
                  <>
                    <Loader2 size={18} className="mr-2 animate-spin" /> {t('contact.btn.sending')}
                  </>
                )}
                {formState === 'success' && (
                  <>
                    <CheckCircle2 size={18} className="mr-2" /> {t('contact.btn.sent')}
                  </>
                )}
                {formState === 'error' && (
                  <>
                    <Mail size={18} className="mr-2" /> {t('contact.btn.send')}
                  </>
                )}
              </button>
              {errorMessage && (
                <p className="text-sm text-red-400 text-left">{errorMessage}</p>
              )}
            </form>
          </div>

          <a href="mailto:ilhambustomi55@gmail.com" className="inline-block px-8 py-4 border border-accent-cyan text-accent-cyan hover:bg-accent-cyan/10 font-mono rounded transition-all">
            {t('contact.emailDirect')}
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
