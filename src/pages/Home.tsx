import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Menu,
  Star,
  Shield,
  Stethoscope,
  Smile,
  ChevronRight,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
  X as XIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Emojis are banned, using Lucide icons only.

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.2 },
};

const staggerItem = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen font-sans text-[#1A1A2E] overflow-hidden">
      {/* Navbar */}
      <nav className="bg-[#E8E0FF] py-4 px-6 md:px-12 flex items-center justify-between z-50 relative">
        <div className="flex items-center gap-2">
          <div className="bg-[#4B2EC2] p-2 rounded-xl text-white">
            <Smile size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight text-[#1A1A2E]">
            BrightSmile
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 font-medium text-[#1A1A2E]">
          <a href="#" className="hover:text-[#4B2EC2] transition-colors">Home</a>
          <a href="#services" className="hover:text-[#4B2EC2] transition-colors">Services</a>
          <a href="#about" className="hover:text-[#4B2EC2] transition-colors">About</a>
          <a href="#contact" className="hover:text-[#4B2EC2] transition-colors">Contact</a>
        </div>

        <div className="hidden md:block">
          <Button className="bg-[#4B2EC2] hover:bg-[#3D1FA3] text-white rounded-full px-6 py-5 shadow-md">
            Book Appointment
          </Button>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden text-[#1A1A2E]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          {isMobileMenuOpen ? <XIcon size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-[#E8E0FF] shadow-lg p-6 flex flex-col gap-4 z-40 border-t border-purple-200">
          <a href="#" className="text-lg font-medium hover:text-[#4B2EC2]">Home</a>
          <a href="#services" className="text-lg font-medium hover:text-[#4B2EC2]">Services</a>
          <a href="#about" className="text-lg font-medium hover:text-[#4B2EC2]">About</a>
          <a href="#contact" className="text-lg font-medium hover:text-[#4B2EC2]">Contact</a>
          <Button className="bg-[#4B2EC2] hover:bg-[#3D1FA3] text-white rounded-full mt-4 w-full">
            Book Appointment
          </Button>
        </div>
      )}

      {/* Hero Section */}
      <section className="bg-[#E8E0FF] relative">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center pt-8 md:pt-16 pb-16 md:pb-24 min-h-[85vh]">
          {/* Left Content */}
          <motion.div
            className="md:w-1/2 md:pr-16 z-10"
            initial="initial"
            animate="whileInView"
            variants={staggerContainer}
          >
            <motion.div variants={staggerItem} className="flex items-center gap-3 mb-6 bg-white/60 w-fit px-4 py-2 rounded-full border border-white/40 shadow-sm backdrop-blur-sm">
              <div className="flex -space-x-2">
                <img src="/images/avatar1.png" alt="Happy client" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                <img src="/images/avatar2.png" alt="Happy client" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                <img src="/images/avatar3.png" alt="Happy client" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
              </div>
              <span className="font-semibold text-sm">138+</span>
              <span className="text-sm text-gray-600">Happy Client</span>
            </motion.div>

            <motion.h1 variants={staggerItem} className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6 text-[#1A1A2E] tracking-tight">
              Your Smile Deserves <br className="hidden lg:block" />
              The Best Personalized <br className="hidden lg:block" />
              Dental Care
            </motion.h1>

            <motion.p variants={staggerItem} className="text-lg md:text-xl text-gray-700 mb-8 max-w-lg leading-relaxed">
              From Routine Checkups To Advanced Treatments, Our Expert Team Is Dedicated To Keeping Your Smile Healthy & Bright
            </motion.p>

            <motion.div variants={staggerItem}>
              <Button className="bg-[#4B2EC2] hover:bg-[#3D1FA3] text-white rounded-full px-8 py-6 text-lg shadow-lg shadow-purple-900/20 group">
                Book Appointment
                <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>

            {/* Decorative element */}
            <div className="absolute top-1/4 left-[40%] opacity-20 pointer-events-none hidden md:block">
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#4B2EC2]">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
                <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
                <line x1="9" y1="9" x2="9.01" y2="9"/>
                <line x1="15" y1="9" x2="15.01" y2="9"/>
              </svg>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div 
            className="md:w-1/2 w-full mt-12 md:mt-0 relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative md:-ml-12 md:-mr-12 rounded-[2.5rem] overflow-hidden shadow-2xl h-[500px] md:h-[700px] md:scale-105 z-20">
              <img 
                src="/images/hero.png" 
                alt="Happy couple smiling" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Background blob for image depth */}
            <div className="absolute -top-8 -right-8 w-64 h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70 z-0"></div>
          </motion.div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="bg-white py-16 px-6 md:px-12 relative z-30 -mt-8 mx-6 md:mx-12 rounded-3xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-gray-100">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
        >
          {[
            { label: "FOR ALL TIME WE GROW", value: "98%", desc: "All Time Patient Satisfaction Rate" },
            { label: "FOR CURRENT 3 YEARS", value: "4.9/5", desc: "Star Rating on Google Reviews" },
            { label: "FOR CURRENT 5 YEARS", value: "10K+", desc: "Happy Patients and Still Growing!" },
            { label: "FOR EVERY DENTIST", value: "20+", desc: "Years of Experience in Dental Excellence" }
          ].map((stat, idx) => (
            <motion.div key={idx} variants={staggerItem} className={`flex flex-col space-y-2 ${idx !== 3 ? 'lg:border-r border-gray-200 lg:pr-8' : ''}`}>
              <span className="text-xs font-bold text-[#4B2EC2] uppercase tracking-wider">{stat.label}</span>
              <span className="text-5xl font-extrabold text-[#1A1A2E]">{stat.value}</span>
              <span className="text-sm text-gray-500 font-medium">{stat.desc}</span>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 md:px-12 bg-[#F8F9FB]">
        <div className="max-w-[1400px] mx-auto">
          <motion.div className="mb-12 text-center md:text-left" variants={fadeIn} initial="initial" whileInView="whileInView">
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#1A1A2E]">Our Services</h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[
              { title: "Teeth Whitening", img: "/images/service1.png", desc: "Achieve a brilliant, confident smile with our advanced whitening treatments." },
              { title: "Dental Implants", img: "/images/service2.png", desc: "Permanent, natural-looking solutions to replace missing teeth perfectly." },
              { title: "General Dentistry", img: "/images/service3.png", desc: "Comprehensive care for your whole family, from cleanings to fillings." },
              { title: "Orthodontics", img: "/images/service4.png", desc: "Straighten your smile with modern braces or clear aligners." }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                variants={fadeIn}
                initial="initial"
                whileInView="whileInView"
                className="bg-white rounded-[2rem] p-6 flex flex-col sm:flex-row items-center gap-6 shadow-sm hover:shadow-xl transition-shadow border border-gray-100"
              >
                <div className="flex-1 space-y-4">
                  <h3 className="text-2xl font-bold text-[#1A1A2E]">{service.title}</h3>
                  <p className="text-gray-600">{service.desc}</p>
                  <Button variant="outline" className="rounded-full text-[#4B2EC2] border-[#4B2EC2] hover:bg-[#E8E0FF]">
                    Appointment
                  </Button>
                </div>
                <div className="w-full sm:w-48 h-48 flex-shrink-0">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover rounded-3xl shadow-md" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-[1400px] mx-auto text-center">
          <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" className="max-w-3xl mx-auto mb-16">
            <span className="text-sm font-bold text-[#4B2EC2] uppercase tracking-wider mb-4 block">Key Benefits</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#1A1A2E] leading-tight">
              Advanced Dental Care In A Warm And Welcoming Environment
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Smile className="text-[#4B2EC2] w-8 h-8" />, title: "Personalized Care", desc: "Treatment plans tailored specifically to your unique dental needs and goals." },
              { icon: <Stethoscope className="text-[#4B2EC2] w-8 h-8" />, title: "Experienced Team", desc: "Highly skilled professionals utilizing the latest techniques and technologies." },
              { icon: <Shield className="text-[#4B2EC2] w-8 h-8" />, title: "Comfortable Experience", desc: "A relaxing, pain-free environment designed to ease any dental anxiety." }
            ].map((benefit, idx) => (
              <motion.div 
                key={idx}
                variants={fadeIn}
                initial="initial"
                whileInView="whileInView"
                className="bg-[#F8F9FB] rounded-[2rem] p-8 text-left hover:-translate-y-2 transition-transform duration-300 border border-gray-100"
              >
                <div className="bg-[#E8E0FF] w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  {benefit.icon}
                </div>
                <h3 className="text-2xl font-bold text-[#1A1A2E] mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 md:px-12 bg-[#E8E0FF]">
        <div className="max-w-[1400px] mx-auto">
          <motion.div className="mb-16 text-center" variants={fadeIn} initial="initial" whileInView="whileInView">
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#1A1A2E]">What Our Customers Say <br/> About BrightSmile</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { quote: "The most comfortable dental experience I've ever had. The staff is incredibly warm and professional.", name: "Sarah Johnson", role: "Marketing Manager", img: "/images/avatar1.png" },
              { quote: "State-of-the-art facility with a team that truly cares. They explained every step of my implant procedure.", name: "Michael E. Boon", role: "Engineer", img: "/images/avatar2.png" },
              { quote: "I used to fear the dentist, but BrightSmile completely changed my perspective. My teeth have never looked better!", name: "Emily Chen", role: "Teacher", img: "/images/avatar3.png" }
            ].map((testimonial, idx) => (
              <motion.div 
                key={idx}
                variants={fadeIn}
                initial="initial"
                whileInView="whileInView"
                className="bg-white p-8 rounded-[2rem] shadow-sm relative"
              >
                <div className="flex gap-1 mb-6">
                  {[1,2,3,4,5].map(star => <Star key={star} className="w-5 h-5 fill-[#4B2EC2] text-[#4B2EC2]" />)}
                </div>
                <p className="text-gray-700 text-lg italic mb-8">"{testimonial.quote}"</p>
                <div className="flex items-center gap-4">
                  <img src={testimonial.img} alt={testimonial.name} className="w-14 h-14 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-[#1A1A2E]">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-[1400px] mx-auto bg-[#1A1A2E] rounded-[3rem] overflow-hidden flex flex-col md:flex-row relative shadow-2xl">
          <div className="md:w-1/2 p-12 md:p-20 z-10 flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              Register And Get 25% Off Today!
            </h2>
            <p className="text-gray-300 mb-8 text-lg">
              Join our community and get access to exclusive offers, personalized tips, and priority bookings.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 rounded-full h-14 px-6 text-lg focus-visible:ring-[#4B2EC2]"
              />
              <Button className="bg-[#4B2EC2] hover:bg-[#3D1FA3] text-white h-14 rounded-full px-8 text-lg shadow-lg">
                Subscribe
              </Button>
            </div>
          </div>
          <div className="md:w-1/2 h-64 md:h-auto relative">
            <img src="/images/cta.png" alt="Happy patients" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A2E] via-[#1A1A2E]/50 to-transparent md:block hidden"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E] to-transparent md:hidden block"></div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0D0D1A] text-white pt-20 pb-8 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-[#4B2EC2] p-2 rounded-xl text-white">
                <Smile size={24} />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">
                BrightSmile
              </span>
            </div>
            <p className="text-gray-400 max-w-sm">
              Making the world brighter, one smile at a time. Your trusted partner for comprehensive dental care.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Services We Offer</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">General Dentistry</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cosmetic Dentistry</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Orthodontics</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Restorative Care</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Family & Pediatric Dentistry</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Account</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Sign Up</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Log In</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Reset Password</a></li>
              <li><a href="#" className="hover:text-white transition-colors">My Account</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Social Media</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#4B2EC2] transition-colors"><Facebook size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#4B2EC2] transition-colors"><Instagram size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#4B2EC2] transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#4B2EC2] transition-colors"><Youtube size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#4B2EC2] transition-colors"><Twitter size={20} /></a>
            </div>
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© 2026 Copyright BrightSmile. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
