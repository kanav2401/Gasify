import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageSquare, PhoneCall, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const FAQ = () => {
  const [openItem, setOpenItem] = useState(0);

  const faqs = [
    {
      question: "How do I book a gas cylinder?",
      answer: "Login to your account, select your preferred payment method, enter your delivery address, and click 'Book Now'. Your booking will be processed and you'll receive a confirmation."
    },
    {
      question: "What payment options are available?",
      answer: "We accept multiple payment methods: Cash on delivery, UPI transfers, and Paytm QR code payments. Choose the option that's most convenient for you."
    },
    {
      question: "How long does delivery take?",
      answer: "Delivery typically happens within 24 hours after booking approval. We'll notify you about the delivery status through your dashboard."
    },
    {
      question: "Can I track my booking status?",
      answer: "Yes! You can track your booking status in real-time through your dashboard. The status will show as 'Pending', 'Approved', or 'Delivered'."
    },
    {
      question: "What if I'm not home during delivery?",
      answer: "Please ensure someone is available at the delivery address during the scheduled time. If no one is available, we'll attempt delivery again the next day."
    },
    {
      question: "Is there a minimum order requirement?",
      answer: "No, you can book a single gas cylinder at a time. There's no minimum order requirement for our services."
    },
    {
      question: "What should I do if I have a complaint?",
      answer: "You can contact our customer support through the Contact Us page or call us directly. We're committed to resolving any issues promptly."
    },
    {
      question: "Can I cancel my booking?",
      answer: "Bookings can be cancelled within 2 hours of placement. After that, please contact our support team for assistance."
    }
  ];

  return (
    <div className="min-h-[calc(100vh-6rem)] relative overflow-hidden py-12 px-4 sm:px-6 lg:px-8">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-slate-50 -z-10" />
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/20 rounded-full blur-[100px] -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[100px] -z-10 animate-pulse-slow" />

      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-16 h-16 bg-blue-50 rounded-2xl mx-auto mb-6 flex items-center justify-center border border-blue-100 shadow-sm"
          >
            <MessageSquare className="w-8 h-8 text-primary" />
          </motion.div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Frequently Asked Questions</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Everything you need to know about booking, delivery, and managing your Gasify account.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 md:p-8"
        >
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${openItem === index ? 'border-primary ring-1 ring-primary/20 bg-primary/5 shadow-md' : 'border-slate-200 bg-white hover:border-primary/50'}`}
              >
                <button
                  className="w-full px-6 py-5 text-left flex justify-between items-center outline-none group"
                  onClick={() => setOpenItem(openItem === index ? -1 : index)}
                >
                  <h3 className={`font-bold transition-colors ${openItem === index ? 'text-primary' : 'text-slate-800 group-hover:text-primary/80'}`}>
                    {faq.question}
                  </h3>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${openItem === index ? 'bg-primary text-white rotate-180' : 'bg-slate-50 text-slate-400 group-hover:bg-primary/10 group-hover:text-primary'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>
                <AnimatePresence>
                  {openItem === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-2">
                        <p className="text-slate-600 leading-relaxed text-sm md:text-base">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Contact CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative overflow-hidden rounded-3xl glass-card border-none bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8 sm:p-10 text-center shadow-xl"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-primary/20 rounded-full blur-2xl -z-10" />
          
          <h3 className="text-2xl font-bold mb-4">Still Have Questions?</h3>
          <p className="text-slate-300 mb-8 max-w-lg mx-auto">
            Can't find the answer you're looking for? Our dedicated support team is here to help you out.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact" 
              className="py-4 px-8 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold shadow-lg shadow-primary/30 transition-all hover:-translate-y-0.5 inline-flex justify-center items-center gap-2 group"
            >
              <Mail className="w-5 h-5" /> Contact Support
            </Link>
            <a 
              href="tel:+918804700079" 
              className="py-4 px-8 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-xl font-bold transition-all hover:-translate-y-0.5 inline-flex justify-center items-center gap-2 backdrop-blur-sm"
            >
              <PhoneCall className="w-5 h-5" /> +91 8804700079
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default FAQ;