'use client';

import React from 'react';
import { BsCheckCircle } from 'react-icons/bs'; // "Bs" = Bootstrap icon set


const features = [
  {
    title: 'Holistic Education',
    desc: 'We nurture the mind, body, and spirit through a balanced blend of academics, yoga, and moral values.',
  },
  {
    title: 'Vedic Knowledge & Wisdom',
    desc: 'Students learn Sanskrit, Vedas, and ancient scriptures guided by experienced Gurus.',
  },
  {
    title: 'Spiritual Environment',
    desc: 'Daily rituals, meditation, and satsangs foster discipline, inner peace, and self-awareness.',
  },
  {
    title: 'Personalized Mentorship',
    desc: 'The Guru-Shishya tradition ensures every student receives personal guidance and care.',
  },
  {
    title: 'Value-Based Living',
    desc: 'Our teachings instill humility, compassion, honesty, and responsibility from a young age.',
  },
  {
    title: 'Cultural & Ethical Foundation',
    desc: 'We help students connect with their roots and uphold India’s timeless cultural heritage.',
  },
];

const WhyChooseUs = () => {
  return (
    <section id="why" className="py-5 bg-white">
      <div className="container">
        <h2 className="mb-5 text-center">Why Choose Our Gurukul?</h2>
        <div className="row g-4">
          {features.map((feature, index) => (
            <div key={index} className="col-md-4" data-aos="fade-up" data-aos-delay={index * 100}>
              <div className="border rounded p-4 h-100 text-center shadow-sm">
              <BsCheckCircle className="text-success mb-2" size={24} />
                <h5 className="fw-semibold">{feature.title}</h5>
                <p className="text-muted small">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
