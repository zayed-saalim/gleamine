import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ContactPage: React.FC = () => {
  const { siteContent, showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
    showToast('Your message has been recorded in this prototype.');
  };

  return (
    <div className="bg-white pb-24 pt-14 lg:pt-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium tracking-[0.2em] text-[#8064F5] uppercase">
              Client Concierge
            </p>
            <h1 className="mt-3 font-serif text-[46px] font-normal leading-tight text-[#111111] sm:text-[58px]">
              Contact <span className="italic">Gleamine.</span>
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-[#111111]/70">
              Questions regarding shades, orders, or skincare pairings? Reach out to our concierge
              team and we will respond promptly.
            </p>

            <dl className="mt-10 space-y-5 border-t border-[#E8E7E5] pt-8 text-[14px]">
              <div>
                <dt className="text-[11px] font-medium tracking-[0.14em] text-[#111111]/45 uppercase">
                  Email
                </dt>
                <dd className="mt-1 text-[#111111]">{siteContent.contactEmail}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium tracking-[0.14em] text-[#111111]/45 uppercase">
                  Telephone
                </dt>
                <dd className="mt-1 tabular-nums text-[#111111]">{siteContent.contactPhone}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium tracking-[0.14em] text-[#111111]/45 uppercase">
                  Studio
                </dt>
                <dd className="mt-1 text-[#111111]">{siteContent.contactAddress}</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#F8F7F5] p-8 sm:p-12">
              {sent ? (
                <div className="py-12">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#8064F5] text-white">
                    <Check className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <h2 className="font-serif text-[34px] text-[#111111]">Message Received</h2>
                  <p className="mt-3 max-w-md text-[14px] text-[#111111]/70">
                    Thank you for writing to Gleamine. This prototype stores no external email
                    transmissions.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-6 border border-[#111111] px-6 py-2.5 text-[11px] font-medium tracking-[0.14em] uppercase hover:bg-[#111111] hover:text-white"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="mb-2 block text-[11px] font-medium tracking-[0.14em] text-[#111111]/60 uppercase">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="h-12 w-full border border-[#DCDAD6] bg-white px-4 text-[14px] text-[#111111] focus:border-[#8064F5]"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-[11px] font-medium tracking-[0.14em] text-[#111111]/60 uppercase">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-12 w-full border border-[#DCDAD6] bg-white px-4 text-[14px] text-[#111111] focus:border-[#8064F5]"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-[11px] font-medium tracking-[0.14em] text-[#111111]/60 uppercase">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full border border-[#DCDAD6] bg-white p-4 text-[14px] text-[#111111] focus:border-[#8064F5]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="h-12 w-full bg-[#111111] text-[12px] font-medium tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#8064F5] sm:w-auto sm:px-10"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
