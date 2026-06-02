import { useState } from 'react';
import { submitContact } from './api';

function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    subject: '',
    email: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit() {
    if (!formData.firstName || !formData.email || !formData.message) {
      alert('Please fill in First Name, Email and Message!');
      return;
    }

    try {
      setLoading(true);
      await submitContact(formData);
      alert(`Thank you ${formData.firstName}! Your message has been sent!`);
      setFormData({ firstName: '', lastName: '', phone: '', subject: '', email: '', message: '' });
    } catch (error) {
      alert('Something went wrong. Please try again!');
    } finally {
      setLoading(false);
    }
  }

  const inputClass = "w-full px-4 py-3 bg-[#1e2a38] border border-[#2d3e50] rounded text-white text-sm focus:outline-none focus:border-cyan-400";

  return (
    <div id="contact" className="bg-[#243342] px-6 md:px-16 py-12 md:py-20 text-white">

      <h2 className="text-center text-3xl md:text-4xl font-bold mb-10 md:mb-16">
        Contact <span className="text-cyan-400">Me</span>
      </h2>

      <div className="flex flex-col md:flex-row gap-10 md:gap-16">

        {/* Left Side */}
        <div className="flex-1">
          <p className="text-gray-400 text-sm leading-relaxed mb-10">
            I am professional Web designer. I have designed more than 50 web template
            for my client. You can hire me for design your personal, business or other
            website template. You can trust me. I complied your work with your full satisfaction.
          </p>
          <div className="flex gap-6 flex-wrap">
            <a href="tel:+250000000000" className="text-cyan-400 text-2xl hover:scale-110 transition">📞</a>
            <a href="mailto:ngaboblaise@gmail.com" className="text-cyan-400 text-2xl hover:scale-110 transition">✉️</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-cyan-400 text-2xl hover:scale-110 transition">💼</a>
            <a href="#contact" className="text-cyan-400 text-2xl hover:scale-110 transition">📍</a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-cyan-400 text-2xl hover:scale-110 transition">👤</a>
          </div>
        </div>

        {/* Right Side — Form */}
        <div className="flex-[2]">

          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <input name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First Name" className={inputClass} />
            <input name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last Name" className={inputClass} />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" className={inputClass} />
            <input name="subject" value={formData.subject} onChange={handleChange} placeholder="Subject" className={inputClass} />
          </div>

          <div className="mb-4">
            <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" className={inputClass} />
          </div>

          <div className="mb-6">
            <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Message" rows={5} className={`${inputClass} resize-none`} />
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full py-4 bg-cyan-400 text-[#1e2a38] font-bold text-lg rounded hover:bg-cyan-300 transition cursor-pointer disabled:opacity-50"
          >
            {loading ? 'Sending...' : 'Submit'}
          </button>

        </div>
      </div>

      <p className="text-center text-gray-600 text-sm mt-16">
        Copyright 2024 All Rights Reserved By Ngabo Blaise
      </p>
    </div>
  );
}

export default Contact;