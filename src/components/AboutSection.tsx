'use client';

import React from 'react';

const AboutSection = () => {
  return (
    <section id="about" className="py-5 bg-light">
      <div className="container">
        <h2 className="mb-4 text-center">About Gurukul</h2>

        {/* Intro Paragraph */}
        <p className="text-center mx-auto mb-5" style={{ maxWidth: '800px' }}>
          Gurukul is a timeless educational system that blends traditional wisdom with modern innovation.
          It fosters holistic development through discipline, value-based learning, and community living.
        </p>

        {/* Facilities, Education System, Social Role — Placeholder for Expansion */}
        <div className="row mb-5">
          <div className="col-12">
            <h4 className="mb-3">Our Facilities & Education System</h4>
            <p>
            Our Gurukul is equipped with serene, nature-aligned classrooms designed to foster focused and distraction-free learning. These open-air or minimally enclosed spaces connect students to the environment while nurturing concentration and discipline. We proudly house a rich Vedic library, featuring ancient scriptures, rare palm-leaf manuscripts, and modern commentaries — all accessible to students and scholars for deep study and contemplation.

In addition, we offer a vibrant schedule of spiritual practices, including daily yajnas (fire rituals), mantra recitation, meditation, and yoga. These rituals are not just spiritual exercises but part of the daily rhythm that instills mindfulness, discipline, and inner harmony. The Gurukul also features dedicated spaces for self-study, teacher-disciple satsangs, and herbal gardens used in Ayurveda teaching.

Together, these facilities cultivate a holistic educational experience — blending intellectual rigor, spiritual grounding, and physical wellbeing in a peaceful, community-based environment.
            </p>

            <h4 className="mt-4 mb-3">Position in Society</h4>
            <p>
            Gurukuls have historically served as the foundation of Indian education, shaping generations of scholars, spiritual leaders, philosophers, and statesmen. Through a guru-shishya (teacher-student) tradition based on discipline, respect, and lifelong learning, Gurukuls cultivated minds capable of profound thought and responsible leadership. Eminent personalities like Chanakya, Swami Vivekananda, Adi Shankaracharya, and countless rishis and acharyas were products of this powerful system.

Beyond academics, Gurukuls played a crucial role in preserving and transmitting India’s cultural and spiritual heritage — safeguarding ancient Vedic scriptures, Sanskrit language, music, yoga, Ayurveda, astronomy, and moral philosophy. At a time when formal institutions were scarce, Gurukuls acted as custodians of indigenous knowledge, ensuring that traditions and wisdom were passed on intact through generations.

In today’s society, their relevance continues as they inspire value-based education, sustainable living, and a revival of holistic human development — blending intellect, character, and compassion in an increasingly fragmented world.
            </p>
          </div>
        </div>

        {/* Cards for Services or Offerings */}
        <h3 className="mb-4 text-center">Our Offerings</h3>
        <div className="row g-4 mb-5">
          <div className="col-md-6">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Traditional Vedic Education</h5>
                <p className="card-text">
                  Emphasis on Sanskrit scriptures, moral conduct, and ancient sciences like Ayurveda, Yoga, and Astrology.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Modern Integration</h5>
                <p className="card-text">
                  Blending classical education with modern tools—digital learning, coding basics, and global ethics.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <h3 className="text-center mb-4">What People Say</h3>
        <div id="testimonialCarousel" className="carousel slide" data-bs-ride="carousel">   
          <div className="carousel-inner">
            <div className="carousel-item active text-center p-4 bg-white shadow-sm rounded">
              <p className="mb-3">"This Gurukul changed my life. The teachings are timeless."</p>
              <h5>Ramesh Kumar</h5>
              <small>Alumnus, 2023 Batch</small>
            </div>
            <div className="carousel-item text-center p-4 bg-white shadow-sm rounded">
              <p className="mb-3">"The environment and values instilled here are priceless."</p>
              <h5>Meena Sharma</h5>
              <small>Parent</small>
            </div>
            <div className="carousel-item text-center p-4 bg-white shadow-sm rounded">
              <p className="mb-3">"A perfect blend of culture and knowledge. Proud to be a part of it."</p>
              <h5>Dr. Anil Verma</h5>
              <small>Guest Lecturer</small>
            </div>
          </div>
          <button className="carousel-control-prev btn-primary" type="button" data-bs-target="#testimonialCarousel" style={{
            background:"#208825"
          }} data-bs-slide="prev">
            <span className="carousel-control-prev-icon"></span>
          </button>
          <button className="carousel-control-next btn-primary" style={{
            background:"#208825"
          }}  type="button" data-bs-target="#testimonialCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
