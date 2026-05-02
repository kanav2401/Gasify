import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Zap,
  Truck,
  ShieldCheck,
  History,
  UserPlus,
  CalendarCheck,
  Quote,
  ChevronRight,
  ShieldEllipsis,
  Flame,
  ArrowRight,
  Plus,
  Minus
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y, Autoplay } from 'swiper/modules';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/auth';
import { motion, AnimatePresence } from 'framer-motion';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const features = [
  { icon: <Zap />, title: 'Lightning Fast', desc: 'Book your cylinder in just a few clicks with our streamlined process.', delay: 0.1 },
  { icon: <Truck />, title: 'Speedy Delivery', desc: 'Guaranteed 24-hour delivery directly to your doorstep.', delay: 0.2 },
  { icon: <ShieldCheck />, title: 'Secure Payments', desc: 'Multiple safe payment options including UPI, Cards & Cash.', delay: 0.3 },
  { icon: <History />, title: 'Smart Tracking', desc: 'Monitor your booking history and delivery status in real-time.', delay: 0.4 },
];

const howItWorks = [
  { icon: <UserPlus />, title: 'Create Account', desc: 'Sign up in seconds and verify your details.' },
  { icon: <CalendarCheck />, title: 'Book Cylinder', desc: 'Select your preferred time slot and payment method.' },
  { icon: <Truck />, title: 'Get Delivered', desc: 'Relax while we bring the energy to your home.' },
];

const testimonials = [
  { name: 'Smriti Mandhana', location: 'Delhi, India', img: 'https://randomuser.me/api/portraits/women/44.jpg', text: 'Quick and reliable service. Highly satisfied with the completely hassle-free booking process!' },
  { name: 'Shreyas Iyer', location: 'Mumbai, India', img: 'https://randomuser.me/api/portraits/men/32.jpg', text: 'The dashboard makes it incredibly easy to manage my bookings and track delivery status perfectly.' },
  { name: 'Abhishek Sharma', location: 'Jalandhar, India', img: 'https://randomuser.me/api/portraits/men/67.jpg', text: 'Great support team and always on time delivery. It saves me so much time. Highly recommended!' },
  { name: 'Deepti Patel', location: 'Ahmedabad, India', img: 'https://randomuser.me/api/portraits/women/22.jpg', text: 'Love the new interface! Booking a cylinder has never been easier and the delivery is always prompt.' },
];

const faqs = [
  { question: "How fast is the delivery?", answer: "We guarantee delivery within 24 hours of your booking confirmation. You can also track your delivery person in real-time." },
  { question: "What are the payment options?", answer: "You can pay securely via UPI, Credit/Debit cards, or choose Pay on Delivery (Cash or UPI at your doorstep)." },
  { question: "Can I cancel my booking?", answer: "Yes, you can cancel your booking from your dashboard anytime before the cylinder is out for delivery without any cancellation charges." },
];

const HomePage = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeFAQ, setActiveFAQ] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, user => {
      if (user && user.email === 'uday11brar@gmail.com') {
        setIsAdmin(true);
      }
    });
    return () => unsub();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full overflow-hidden bg-black">
        {/* Background Image */}
        <img
          src="/bg.png"
          alt="Gasify Hero"
          className="absolute inset-0 h-full w-full object-cover object-right"
        />

        {/* Overlay Gradient for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />

        {/* Content */}
        <div className="relative z-10 flex h-full items-center px-6 max-w-7xl mx-auto w-full">
          <div className="max-w-xl text-white">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm backdrop-blur-md"
            >
              <Flame className="h-4 w-4 text-green-400" />
              Powering your life, every day
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl font-bold leading-tight md:text-6xl"
            >
              Welcome to{" "}
              <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                Gasify
              </span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-4 text-lg text-gray-300 md:text-xl"
            >
              24/7 Online Booking & Fast Delivery
            </motion.p>

            {/* CTA Button */}
            <motion.button
              onClick={() => navigate('/booking')}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 px-8 py-4 font-bold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:shadow-green-500/30 w-full sm:w-auto"
            >
              <Flame className="h-5 w-5" />
              Book Now
              <ArrowRight className="h-5 w-5" />
            </motion.button>
          </div>
        </div>
      </section>



      {/* Features Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Why Choose Gasify?</h2>
            <p className="text-lg text-slate-500">We've reimagined the gas booking experience to be faster, safer, and completely transparent.</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: f.delay }}
                className="group relative bg-slate-50 hover:bg-white p-8 rounded-3xl border border-slate-100 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    {React.cloneElement(f.icon, { className: "w-6 h-6" })}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{f.title}</h3>
                  <p className="text-slate-500 leading-relaxed">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
             <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">How It Works</h2>
             <p className="text-lg text-slate-500">Get your cylinder delivered in three simple steps.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-1/4 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20 -z-10"></div>
            
            {howItWorks.map((step, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="flex flex-col items-center text-center relative"
              >
                <div className="w-20 h-20 rounded-full bg-white shadow-xl shadow-primary/10 border-4 border-slate-50 flex items-center justify-center text-primary mb-6 relative group">
                  {/* Step Number Badge */}
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center font-bold text-sm border-2 border-white">
                    {i + 1}
                  </span>
                  {React.cloneElement(step.icon, { className: "w-8 h-8 group-hover:scale-110 transition-transform" })}
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-3">{step.title}</h4>
                <p className="text-slate-500 max-w-xs">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Loved by Thousands</h2>
            <p className="text-lg text-slate-500">Don't just take our word for it.</p>
          </div>

          <Swiper
            modules={[Navigation, Pagination, A11y, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true, el: '.swiper-pagination-custom' }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="!pb-16"
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={i} className="h-auto">
                <div className="h-full bg-slate-50 rounded-3xl p-8 text-left border border-slate-100 hover:shadow-xl hover:bg-white hover:border-primary/20 transition-all duration-300 relative flex flex-col">
                  <div className="absolute top-6 right-6 text-primary/10">
                     <Quote className="w-12 h-12 fill-current" />
                  </div>
                  <p className="text-slate-700 leading-relaxed mb-8 relative z-10 flex-grow">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-4 mt-auto relative z-10">
                    <img src={t.img} alt={t.name} className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-md" />
                    <div>
                      <p className="font-bold text-slate-900">{t.name}</p>
                      <p className="text-sm text-slate-500">{t.location}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="swiper-pagination-custom flex justify-center mt-4 space-x-2"></div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Happy Customers', value: '10K+' },
              { label: 'Cities Covered', value: '50+' },
              { label: 'Daily Deliveries', value: '1,000+' },
              { label: 'Uptime', value: '99.9%' }
            ].map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <h3 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400 mb-2">{stat.value}</h3>
                <p className="text-slate-400 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-24 bg-slate-950 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl font-extrabold text-white mb-4">Our Mission in Action</h2>
          <p className="text-slate-400 mb-12 max-w-xl mx-auto">See how Gasify transforms the everyday experience of securing vital resources at home.</p>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative aspect-video rounded-3xl overflow-hidden bg-slate-800 ring-4 ring-white/10 shadow-2xl group flex items-center justify-center"
          >
            <video 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
              src="/video.mp4" 
              autoPlay 
              loop 
              muted 
              playsInline
            />
            <div className="absolute bottom-0 inset-x-0 p-8 bg-gradient-to-t from-black/90 pt-20 flex justify-between items-end text-left pointer-events-none">
              <div>
                 <p className="text-white font-bold text-xl drop-shadow-md">The Gasify Standard</p>
                 <p className="text-slate-300 text-sm">Promo Video</p>
              </div>
              <div className="text-white/50 text-sm font-semibold">01:45</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* App Download Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-extrabold text-slate-900 mb-6">Take Gasify <br/> Everywhere You Go.</h2>
            <p className="text-lg text-slate-500 leading-relaxed mb-8">Download our official mobile app to track deliveries in real-time, get exclusive mobile-only offers, and book your next cylinder with a single tap.</p>
            <div className="flex gap-4">
              <button className="bg-slate-900 text-white px-6 py-3 rounded-xl flex items-center gap-3 hover:bg-slate-800 transition-colors shadow-lg">
                <ShieldCheck className="w-6 h-6" />
                <div className="text-left">
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">Get it on</div>
                  <div className="text-sm font-bold leading-none">Google Play</div>
                </div>
              </button>
              <button className="bg-slate-900 text-white px-6 py-3 rounded-xl flex items-center gap-3 hover:bg-slate-800 transition-colors shadow-lg">
                <ShieldEllipsis className="w-6 h-6" />
                <div className="text-left">
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">Download on the</div>
                  <div className="text-sm font-bold leading-none">App Store</div>
                </div>
              </button>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[28rem] rounded-[3rem] bg-gradient-to-tr from-primary/10 to-accent/10 border-4 border-slate-50 overflow-hidden flex items-end justify-center pt-12 shadow-2xl"
          >
            <div className="w-64 h-[90%] bg-white rounded-t-[2.5rem] border-8 border-slate-200 shadow-2xl relative overflow-hidden flex flex-col">
               <div className="w-1/3 h-6 bg-slate-200 mx-auto rounded-b-xl absolute top-0 inset-x-0 z-10"></div>
               <div className="w-full h-full bg-slate-50 p-4 pt-12">
                 <div className="w-full h-24 bg-gradient-to-r from-primary to-accent rounded-xl mb-4"></div>
                 <div className="w-full h-8 bg-slate-200 rounded animate-pulse mb-3"></div>
                 <div className="w-3/4 h-8 bg-slate-200 rounded animate-pulse mb-3"></div>
                 <div className="w-full h-32 bg-white border border-slate-200 rounded-xl mt-6"></div>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-slate-50 relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-bl from-primary/5 to-transparent pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-slate-500">Quick answers to questions you may have.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <button
                  onClick={() => setActiveFAQ(activeFAQ === index ? null : index)}
                  className="flex items-center justify-between w-full p-6 text-left focus:outline-none"
                >
                  <span className="text-lg font-semibold text-slate-800">{faq.question}</span>
                  <div className={`p-2 rounded-full transition-colors flex-shrink-0 ml-4 ${activeFAQ === index ? 'bg-primary/10 text-primary' : 'bg-slate-50 text-slate-400 hover:text-primary hover:bg-primary/10'}`}>
                    {activeFAQ === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>
                <AnimatePresence>
                  {activeFAQ === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 text-slate-600 leading-relaxed border-t border-slate-50 mt-2">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/faq" className="inline-flex items-center gap-2 text-primary font-bold hover:text-primary/80 transition-colors uppercase tracking-wide text-sm py-3 px-6 rounded-full bg-primary/5 hover:bg-primary/10">
              View All FAQs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action Promo */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary z-0">
          <div className="absolute inset-0 bg-[url('/bg.jpg')] opacity-20 mix-blend-multiply bg-cover bg-center"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">Ready to Fuel Your Convenience?</h2>
            <p className="text-lg md:text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto">
              Join our growing community and experience the easiest way to book your next gas cylinder.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="bg-accent hover:bg-accent/90 text-white font-bold py-4 px-8 rounded-full shadow-xl shadow-accent/20 transition-all hover:-translate-y-1 hover:shadow-accent/40 text-lg flex justify-center items-center gap-2"
              >
                Start Booking Now
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
      
    </div>
  );
};

export default HomePage;
