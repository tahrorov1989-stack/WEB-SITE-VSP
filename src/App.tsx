/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Calendar, 
  ChevronRight, 
  Star, 
  CheckCircle2, 
  Menu, 
  X, 
  ArrowRight,
  Stethoscope,
  Scissors,
  Layers,
  Smile,
  Baby,
  Activity,
  MessageSquare,
  Award,
  Users,
  Building2,
  Send
} from 'lucide-react';
import { CLINIC_INFO, SERVICES, PRICE_PACKAGES, DOCTORS, REVIEWS, NEWS } from './constants';

const IconMap: Record<string, any> = {
  Stethoscope,
  Scissors,
  Layers,
  Smile,
  Baby,
  Activity
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Asosiy", href: "#hero" },
    { name: "Biz haqimizda", href: "#about" },
    { name: "Xizmatlar", href: "#services" },
    { name: "Narxlar", href: "#pricing" },
    { name: "Shifokorlar", href: "#doctors" },
    { name: "Kontaktlar", href: "#contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <div className="bg-medical-blue text-white py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex gap-6">
            <span className="flex items-center gap-2"><MapPin size={14} /> {CLINIC_INFO.address}</span>
            <span className="flex items-center gap-2"><Clock size={14} /> {CLINIC_INFO.workingHours}</span>
          </div>
          <div className="flex gap-4">
            <a href={`tel:${CLINIC_INFO.phone}`} className="flex items-center gap-2 hover:text-medical-light transition-colors">
              <Phone size={14} /> {CLINIC_INFO.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-white/90 backdrop-blur-sm py-4'}`}>
        <nav className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-medical-blue rounded-full flex items-center justify-center text-white font-bold text-xl">
              SVP
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-medical-blue leading-tight uppercase">{CLINIC_INFO.shortName}</h1>
              <p className="text-[10px] text-slate-500 font-medium tracking-widest uppercase">Samarqand Viloyati</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex gap-8 items-center">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="text-slate-600 hover:text-medical-blue font-medium transition-colors">
                  {link.name}
                </a>
              </li>
            ))}
            <li>
              <button className="bg-medical-blue text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg">
                Qabulga yozilish
              </button>
            </li>
          </ul>

          {/* Mobile Menu Toggle */}
          <button className="lg:hidden p-2 text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t overflow-hidden"
            >
              <ul className="p-4 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href} 
                      className="block py-2 text-slate-600 font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
                <li>
                  <button className="w-full bg-medical-blue text-white py-3 rounded-xl font-semibold">
                    Qabulga yozilish
                  </button>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* Hero Section */}
        <section id="hero" className="relative min-h-[80vh] flex items-center pt-10 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1629909608135-c0276723ca9a?auto=format&fit=crop&q=80&w=1920" 
              alt="Clinic Background" 
              className="w-full h-full object-cover opacity-10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-medical-light text-medical-blue px-4 py-2 rounded-full text-sm font-bold mb-6">
                <Award size={16} /> 45 yillik tajriba
              </div>
              <h2 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight mb-6">
                Sizning tabassumingiz — <span className="text-medical-blue">bizning faxrimiz!</span>
              </h2>
              <p className="text-lg text-slate-600 mb-10 max-w-lg">
                Samarqand viloyat stomatologiya poliklinikasi 1979-yildan beri aholiga yuqori sifatli va professional stomatologik xizmatlar ko'rsatib kelmoqda.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-medical-blue text-white px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 hover:bg-blue-700 transition-all shadow-xl">
                  Qabulga yozilish <Calendar size={20} />
                </button>
                <button className="bg-white text-medical-blue border-2 border-medical-blue px-8 py-4 rounded-full font-bold text-lg hover:bg-medical-light transition-all">
                  Narxlar bilan tanishish
                </button>
              </div>

              <div className="mt-12 flex gap-8">
                <div>
                  <p className="text-3xl font-bold text-medical-blue">400+</p>
                  <p className="text-sm text-slate-500">Kunlik bemorlar</p>
                </div>
                <div className="w-px h-12 bg-slate-200"></div>
                <div>
                  <p className="text-3xl font-bold text-medical-blue">50+</p>
                  <p className="text-sm text-slate-500">Malakali shifokorlar</p>
                </div>
                <div className="w-px h-12 bg-slate-200"></div>
                <div>
                  <p className="text-3xl font-bold text-medical-blue">15+</p>
                  <p className="text-sm text-slate-500">Ilmiy xodimlar</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative hidden lg:block"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800" 
                  alt="Modern Dentistry" 
                  className="w-full h-[500px] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 z-20 glass-card p-6 rounded-2xl max-w-[240px]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-green-100 text-green-600 p-2 rounded-full">
                    <CheckCircle2 size={20} />
                  </div>
                  <p className="font-bold">Davlat kafolati</p>
                </div>
                <p className="text-xs text-slate-500">Rasmiy davlat muassasasi sifatida biz har bir muolaja sifatiga javob beramiz.</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1">
                <div className="grid grid-cols-2 gap-4">
                  <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400" alt="Clinic" className="rounded-2xl h-64 w-full object-cover" referrerPolicy="no-referrer" />
                  <img src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400" alt="Doctor" className="rounded-2xl h-64 w-full object-cover mt-8" referrerPolicy="no-referrer" />
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <h3 className="text-medical-blue font-bold tracking-wider uppercase mb-4">Poliklinika haqida</h3>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">45 yillik tajriba va akademik yondashuv</h2>
                <p className="text-slate-600 mb-6">
                  Samarqand viloyat stomatologiya poliklinikasi 1979-yilda tashkil etilgan. Bugungi kunda biz nafaqat davolash muassasasi, balki Samarqand Davlat Tibbiyot Universitetining ortopedik stomatologiya kafedrasi klinik bazasi ham hisoblanamiz.
                </p>
                <div className="space-y-4 mb-8">
                  {[
                    "Samarqand Davlat Tibbiyot Universitetining rasmiy klinik bazasi",
                    "Zamonaviy diagnostika va davolash uskunalari",
                    "Oliy toifali shifokorlar va ilmiy tadqiqotchilar",
                    "Bir vaqtning o'zida 50 bemorni qabul qilish imkoniyati"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="bg-medical-blue/10 text-medical-blue p-1 rounded-full">
                        <CheckCircle2 size={18} />
                      </div>
                      <span className="font-medium text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-4">
                    <img 
                      src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=100" 
                      alt="Chief Physician" 
                      className="w-16 h-16 rounded-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <p className="font-bold text-slate-900">{CLINIC_INFO.chiefPhysician}</p>
                      <p className="text-sm text-slate-500">Bosh shifokor</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h3 className="text-medical-blue font-bold tracking-wider uppercase mb-4">Bizning xizmatlar</h3>
              <h2 className="text-3xl md:text-4xl font-bold">Barcha turdagi stomatologik yordam</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SERVICES.map((service, idx) => {
                const Icon = IconMap[service.icon];
                return (
                  <motion.div 
                    key={service.id}
                    whileHover={{ y: -10 }}
                    className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-slate-100"
                  >
                    <div className="h-48 overflow-hidden relative">
                      <img 
                        src={service.image} 
                        alt={service.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute bottom-4 left-4 text-white">
                        <Icon size={32} />
                      </div>
                    </div>
                    <div className="p-8">
                      <h4 className="text-xl font-bold mb-3 group-hover:text-medical-blue transition-colors">{service.title}</h4>
                      <p className="text-slate-600 mb-6 text-sm leading-relaxed">{service.description}</p>
                      <a href="#contact" className="inline-flex items-center gap-2 text-medical-blue font-bold text-sm">
                        Batafsil ma'lumot <ArrowRight size={16} />
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h3 className="text-medical-blue font-bold tracking-wider uppercase mb-4">Hamyonbop narxlar</h3>
              <h2 className="text-3xl md:text-4xl font-bold">Ommabop xizmatlar paketlari</h2>
              <p className="text-slate-400 mt-4">Barcha narxlar "tayyor holda" (all inclusive) ko'rsatilgan, yashirin to'lovlar yo'q.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {PRICE_PACKAGES.map((pkg) => (
                <div key={pkg.id} className="bg-slate-800 rounded-3xl overflow-hidden flex flex-col border border-slate-700 hover:border-medical-blue transition-colors">
                  <div className="h-40 overflow-hidden">
                    <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" />
                  </div>
                  <div className="p-6 flex-grow flex flex-col">
                    <h4 className="text-lg font-bold mb-2">{pkg.title}</h4>
                    <p className="text-xs text-slate-400 mb-4">{pkg.description}</p>
                    <div className="space-y-2 mb-6 flex-grow">
                      {pkg.included.map((item, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 size={14} className="text-medical-green mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-4 border-t border-slate-700">
                      <p className="text-sm text-slate-400 mb-1">Narxi:</p>
                      <p className="text-2xl font-bold text-medical-blue mb-4">{pkg.price}</p>
                      <button className="w-full bg-medical-blue hover:bg-blue-600 py-3 rounded-xl font-bold text-sm transition-colors">
                        Yozilish
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-16 text-center">
              <button className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-full font-bold transition-all border border-white/20">
                Barcha narxlar ro'yxatini yuklab olish (PDF)
              </button>
            </div>
          </div>
        </section>

        {/* Doctors Section */}
        <section id="doctors" className="py-24">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <h3 className="text-medical-blue font-bold tracking-wider uppercase mb-4">Bizning jamoa</h3>
                <h2 className="text-3xl md:text-4xl font-bold">Tajribali mutaxassislar</h2>
              </div>
              <button className="text-medical-blue font-bold flex items-center gap-2 hover:underline">
                Barcha shifokorlar <ChevronRight size={20} />
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {DOCTORS.map((doc) => (
                <div key={doc.id} className="group">
                  <div className="relative rounded-3xl overflow-hidden mb-6 aspect-[3/4]">
                    <img 
                      src={doc.image} 
                      alt={doc.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                      <p className="text-white text-sm mb-2 flex items-center gap-2"><Clock size={14} /> Ish vaqti: {doc.workingHours}</p>
                      <button className="bg-white text-medical-blue py-3 rounded-xl font-bold text-sm">
                        Qabulga yozilish
                      </button>
                    </div>
                  </div>
                  <h4 className="text-xl font-bold mb-1">{doc.name}</h4>
                  <p className="text-medical-blue font-semibold text-sm mb-2">{doc.specialty}</p>
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><Award size={14} /> {doc.experience} tajriba</span>
                    {doc.academicStatus && <span className="flex items-center gap-1"><Building2 size={14} /> {doc.academicStatus}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="py-24 bg-medical-light">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h3 className="text-medical-blue font-bold tracking-wider uppercase mb-4">Fikrlar</h3>
              <h2 className="text-3xl md:text-4xl font-bold">Bemorlarimiz biz haqimizda</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {REVIEWS.map((review) => (
                <div key={review.id} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                  <div className="flex gap-1 text-yellow-400 mb-4">
                    {[...Array(review.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                  </div>
                  <p className="text-slate-700 italic mb-6">"{review.comment}"</p>
                  <div className="flex justify-between items-center">
                    <p className="font-bold text-slate-900">{review.name}</p>
                    <p className="text-sm text-slate-400">{review.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24">
          <div className="max-w-7xl mx-auto px-4">
            <div className="bg-white rounded-[40px] overflow-hidden shadow-2xl border border-slate-100 flex flex-col lg:flex-row">
              <div className="lg:w-1/2 p-10 md:p-16 bg-medical-blue text-white">
                <h2 className="text-3xl md:text-4xl font-bold mb-8">Biz bilan bog'laning</h2>
                <p className="text-blue-100 mb-12">Savollaringiz bormi? Bizga qo'ng'iroq qiling yoki quyidagi formani to'ldiring. Biz sizga tez orada javob beramiz.</p>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="bg-white/10 p-3 rounded-2xl">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-blue-200 text-sm mb-1">Telefon raqamimiz:</p>
                      <p className="text-xl font-bold">{CLINIC_INFO.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-white/10 p-3 rounded-2xl">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-blue-200 text-sm mb-1">Manzilimiz:</p>
                      <p className="text-xl font-bold">{CLINIC_INFO.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-white/10 p-3 rounded-2xl">
                      <Clock size={24} />
                    </div>
                    <div>
                      <p className="text-blue-200 text-sm mb-1">Ish vaqti:</p>
                      <p className="text-xl font-bold">{CLINIC_INFO.workingHours}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 pt-12 border-t border-white/10 flex gap-4">
                  <button className="bg-white text-medical-blue px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-50 transition-all">
                    <Send size={20} /> Telegram orqali bog'lanish
                  </button>
                </div>
              </div>

              <div className="lg:w-1/2 p-10 md:p-16">
                <h3 className="text-2xl font-bold mb-8 text-slate-900">Qabulga yozilish</h3>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Ismingiz</label>
                      <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-medical-blue focus:ring-2 focus:ring-medical-blue/20 outline-none transition-all" placeholder="Ismingizni kiriting" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Telefon raqamingiz</label>
                      <input type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-medical-blue focus:ring-2 focus:ring-medical-blue/20 outline-none transition-all" placeholder="+998" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Xizmat turi</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-medical-blue focus:ring-2 focus:ring-medical-blue/20 outline-none transition-all">
                      <option>Xizmatni tanlang</option>
                      {SERVICES.map(s => <option key={s.id}>{s.title}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Xabar yoki savolingiz</label>
                    <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-medical-blue focus:ring-2 focus:ring-medical-blue/20 outline-none transition-all" placeholder="Xabaringizni yozing..."></textarea>
                  </div>
                  <button className="w-full bg-medical-blue text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-medical-blue/20">
                    Yuborish
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-medical-blue rounded-full flex items-center justify-center text-white font-bold">SVP</div>
                <h2 className="text-xl font-bold uppercase">{CLINIC_INFO.shortName}</h2>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Samarqand viloyat stomatologiya poliklinikasi — aholi salomatligi yo'lida 45 yildan ortiq xizmat qilib kelayotgan ishonchli tibbiyot muassasasi.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Tezkor havolalar</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                {navLinks.map(link => (
                  <li key={link.name}><a href={link.href} className="hover:text-medical-blue transition-colors">{link.name}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Xizmatlarimiz</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                {SERVICES.slice(0, 5).map(s => (
                  <li key={s.id}><a href="#services" className="hover:text-medical-blue transition-colors">{s.title}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Bizning manzil</h4>
              <div className="space-y-4 text-slate-400 text-sm">
                <p className="flex items-start gap-3"><MapPin size={18} className="text-medical-blue shrink-0" /> {CLINIC_INFO.address}</p>
                <p className="flex items-center gap-3"><Phone size={18} className="text-medical-blue shrink-0" /> {CLINIC_INFO.phone}</p>
                <p className="flex items-center gap-3"><Clock size={18} className="text-medical-blue shrink-0" /> {CLINIC_INFO.workingHours}</p>
              </div>
            </div>
          </div>

          <div className="pt-10 border-t border-slate-800 flex flex-col md:row justify-between items-center gap-6 text-slate-500 text-sm">
            <p>© {new Date().getFullYear()} {CLINIC_INFO.name}. Barcha huquqlar himoyalangan.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Maxfiylik siyosati</a>
              <a href="#" className="hover:text-white transition-colors">Foydalanish shartlari</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-4">
        <motion.a 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          href="https://t.me/your_telegram" 
          target="_blank"
          className="w-14 h-14 bg-[#0088cc] text-white rounded-full flex items-center justify-center shadow-2xl"
        >
          <Send size={28} />
        </motion.a>
        <motion.a 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          href={`tel:${CLINIC_INFO.phone}`}
          className="w-14 h-14 bg-medical-green text-white rounded-full flex items-center justify-center shadow-2xl"
        >
          <Phone size={28} />
        </motion.a>
      </div>
    </div>
  );
}
