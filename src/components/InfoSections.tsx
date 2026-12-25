import React, { useState } from 'react';
import {
  ShieldCheck,
  Truck,
  Headphones,
  RefreshCw,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Clock,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { STORE_CONTACT, PRODUCT_IMAGES } from '../data/catalog';
import type { StoreSettings } from '../types';
import { ProductMedia } from './EquipmentArtwork';

/* 1. WHY CHOOSE US */
const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: '100% Original Products',
    description: 'Genuine bats, leather balls, and protective gear sourced directly from trusted cricket brands.',
  },
  {
    icon: Truck,
    title: 'Fast & Free Delivery',
    description: 'Complimentary nationwide shipping across Lahore, Karachi, Islamabad, Peshawar, and every city.',
  },
  {
    icon: Headphones,
    title: '24/7 Customer Support',
    description: 'Dedicated sizing guidance for bats, pads, helmets, and club bulk orders whenever you need help.',
  },
  {
    icon: RefreshCw,
    title: 'Easy Returns & Exchange',
    description: 'Hassle-free 7-day size exchange on unused gear so you walk to the crease with complete confidence.',
  },
];

export const WhyChooseUsSection: React.FC = () => (
  <section className="max-w-[1380px] mx-auto px-4 sm:px-6 py-16 sm:py-20">
    <div className="text-center max-w-2xl mx-auto mb-12">
      <p className="text-xs font-bold tracking-[0.22em] text-[#EAB308] uppercase">
        The Ubaid Standard
      </p>
      <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1">
        Why Choose Ubaid Cricket Store
      </h2>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {TRUST_PILLARS.map(({ icon: Icon, title, description }) => (
        <div
          key={title}
          className="bg-[#151013] border border-[#EAB308]/25 rounded-lg p-6 glow-red-hover hover:-translate-y-0.5 flex flex-col"
        >
          <div className="w-12 h-12 rounded-md bg-[#C8102E] text-[#EAB308] flex items-center justify-center mb-5 shrink-0">
            <Icon className="w-6 h-6" />
          </div>
          <h3 className="font-display text-xl font-bold text-white">{title}</h3>
          <p className="text-sm text-zinc-300 leading-relaxed mt-2">{description}</p>
        </div>
      ))}
    </div>
  </section>
);

/* 2. ABOUT US */
export const AboutSection: React.FC<{ onExploreShop?: () => void }> = ({ onExploreShop }) => (
  <section id="about" className="bg-[#16070B] text-white border-y border-[#EAB308]/25">
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-16 sm:py-20 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
      <div className="lg:col-span-6 grid grid-cols-2 gap-4 items-stretch">
        <div className="rounded-lg overflow-hidden bg-[#F4F4F6] border border-zinc-200 aspect-[4/3]">
          <ProductMedia
            image={PRODUCT_IMAGES.helmet}
            alt="Matte black protective cricket helmet"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="rounded-lg overflow-hidden bg-[#F4F4F6] border border-zinc-200 aspect-[4/3]">
          <ProductMedia
            image={PRODUCT_IMAGES.gloves}
            alt="Professional leather cricket batting gloves"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="col-span-2 rounded-lg overflow-hidden bg-[#F4F4F6] border border-zinc-200 aspect-[16/9]">
          <ProductMedia
            image={PRODUCT_IMAGES.shoes}
            alt="Cricket spike shoes designed for turf traction"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="lg:col-span-6 space-y-5">
        <p className="text-xs font-bold tracking-[0.22em] text-[#EAB308] uppercase">
          About Ubaid Cricket Store
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight [text-wrap:balance]">
          Built for Cricketers Who Demand Match-Ready Precision
        </h2>
        <p className="text-base text-zinc-300 leading-relaxed">
          Ubaid Cricket Store was founded with one clear promise: bringing authentic, international-grade
          cricket equipment to players across Pakistan without compromise. Whether you are a tape-ball
          hitter stepping up to hard-ball league cricket, a club captain outfitting your squad, or an
          academy cricketer chasing your next century, our curated gear helps you play fearlessly.
        </p>
        <p className="text-base text-zinc-300 leading-relaxed">
          From hand-graded English willow bats and four-piece stitched leather balls to titanium-grille
          helmets and turf spike shoes, every item we list is carefully inspected for balance,
          durability, and authentic quality — delivered straight to your doorstep with free shipping.
        </p>

        <div className="pt-4 border-t border-white/15 grid grid-cols-3 gap-4">
          <div>
            <p className="font-display text-3xl font-extrabold text-white tabular-nums">100%</p>
            <p className="text-xs text-zinc-400 mt-0.5">Original Equipment</p>
          </div>
          <div>
            <p className="font-display text-3xl font-extrabold text-[#E01A38] tabular-nums">12</p>
            <p className="text-xs text-zinc-400 mt-0.5">Gear Categories</p>
          </div>
          <div>
            <p className="font-display text-3xl font-extrabold text-[#EAB308] tabular-nums">Free</p>
            <p className="text-xs text-zinc-400 mt-0.5">Pakistan Delivery</p>
          </div>
        </div>

        {onExploreShop && (
          <div className="pt-2">
            <button
              type="button"
              onClick={onExploreShop}
              className="h-11 px-7 rounded-md bg-[#C8102E] hover:bg-[#E01A38] text-white text-xs font-bold tracking-wider transition-colors cursor-pointer"
            >
              EXPLORE FULL CATALOG
            </button>
          </div>
        )}
      </div>
    </div>
  </section>
);

/* 3. CONTACT US */
export const ContactSection: React.FC<{ storeSettings?: StoreSettings }> = ({ storeSettings }) => {
  const contact = storeSettings ?? {
    phoneDisplay: STORE_CONTACT.phoneDisplay,
    whatsappDisplay: STORE_CONTACT.whatsappDisplay,
    whatsappNumber: STORE_CONTACT.whatsappNumber,
    email: STORE_CONTACT.email,
    location: STORE_CONTACT.location,
    hours: STORE_CONTACT.hours,
  };
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [whatsappNotice, setWhatsappNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and message.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <section id="contact" className="max-w-[1380px] mx-auto px-4 sm:px-6 py-16 sm:py-20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-xs font-bold tracking-[0.22em] text-[#EAB308] uppercase">
          Get In Touch
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1">
          Contact Ubaid Cricket Store
        </h2>
        <p className="text-sm text-zinc-300 mt-2">
          Questions about bat weight, shoe sizing, or team kits? Send us a message anytime.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Contact Details Column */}
        <div className="lg:col-span-5 bg-[#0B0B0D] text-white rounded-xl p-6 sm:p-8 space-y-6 border border-[#EAB308]/30">
          <div>
            <h3 className="font-display text-2xl font-bold text-white">Store Details</h3>
            <p className="text-xs text-zinc-400 mt-1">
              Placeholder contact information — update inside store configuration.
            </p>
          </div>

          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#EAB308] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-zinc-400">Phone</p>
                <p className="font-semibold tabular-nums">{contact.phoneDisplay}</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#C8102E] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-zinc-400">Email</p>
                <p className="font-semibold break-all">{contact.email}</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#EAB308] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-zinc-400">Store Location</p>
                <p className="font-semibold">{contact.location}</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#C8102E] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-zinc-400">Opening Hours</p>
                <p className="font-semibold">{contact.hours}</p>
              </div>
            </li>
          </ul>

          <div className="pt-2 space-y-2">
            {contact.whatsappNumber && contact.whatsappNumber !== '923000000000' ? (
              <a
                href={`https://wa.me/${contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 rounded-md bg-[#25D366] hover:bg-[#1EBE5D] text-[#0B0B0D] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp ({contact.whatsappDisplay})
              </a>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setWhatsappNotice(true)}
                  className="w-full h-11 rounded-md bg-[#25D366] hover:bg-[#1EBE5D] text-[#0B0B0D] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Us ({contact.whatsappDisplay})
                </button>
                {whatsappNotice && (
                  <p className="text-xs text-[#EAB308]">
                    Open <strong>Admin Panel → Contact &amp; Payment Settings</strong> to enter your live WhatsApp number!
                  </p>
                )}
              </>
            )}
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-xl p-6 sm:p-8">
          {submitted ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#0B0B0D]">
                Message Received!
              </h3>
              <p className="text-sm text-zinc-600 max-w-md mx-auto">
                Thank you for reaching out to Ubaid Cricket Store. Our team will respond shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 h-10 px-5 rounded-md bg-[#0B0B0D] hover:bg-[#C8102E] text-white text-xs font-bold tracking-wider transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <h3 className="font-display text-2xl font-bold text-[#0B0B0D]">Send a Message</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0B0B0D] mb-1.5" htmlFor="c-name">
                    Your Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full h-11 px-3.5 text-sm border border-zinc-300 rounded-md focus:outline-none focus:border-[#C8102E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0B0B0D] mb-1.5" htmlFor="c-phone">
                    Phone Number
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+92 300 0000000"
                    className="w-full h-11 px-3.5 text-sm border border-zinc-300 rounded-md focus:outline-none focus:border-[#C8102E] tabular-nums"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0B0B0D] mb-1.5" htmlFor="c-email">
                  Email Address
                </label>
                <input
                  id="c-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full h-11 px-3.5 text-sm border border-zinc-300 rounded-md focus:outline-none focus:border-[#C8102E]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0B0B0D] mb-1.5" htmlFor="c-message">
                  Message *
                </label>
                <textarea
                  id="c-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask about products, sizes, delivery, or bulk team orders..."
                  className="w-full p-3.5 text-sm border border-zinc-300 rounded-md focus:outline-none focus:border-[#C8102E]"
                />
              </div>
              {error && <p className="text-xs font-semibold text-[#C8102E]">{error}</p>}
              <button
                type="submit"
                className="h-11 px-7 rounded-md bg-[#C8102E] hover:bg-[#E01A38] text-white text-xs font-bold tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                SEND MESSAGE
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
