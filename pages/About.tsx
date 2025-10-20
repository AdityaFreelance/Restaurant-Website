
import React from 'react';
import PageHeader from '../components/PageHeader';

const About: React.FC = () => {
  return (
    <>
      <PageHeader title="About Us" subtitle="A passion for food, a love for community." />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto prose prose-lg text-gray-700">
          <h2>Our Story</h2>
          <p>
            Founded in 2023, our restaurant was born from a simple yet powerful idea: to create a gathering place where people can enjoy delicious, thoughtfully prepared food that nourishes both the body and the soul. Our founders, a team of passionate chefs and food lovers, envisioned a space that was more than just a restaurant—it was a community hub.
          </p>
          <p>
            We believe in the power of food to connect people. Our menu is a celebration of the finest seasonal ingredients, sourced from local farms and purveyors who share our commitment to quality and sustainability. Each dish is crafted with care, designed to be both innovative and comforting.
          </p>
          
          <h2>Our Philosophy</h2>
          <p>
            Our philosophy is rooted in three core principles:
          </p>
          <ul>
            <li><strong>Quality Ingredients:</strong> We use only the freshest, highest-quality ingredients in our kitchen. We have built strong relationships with local farmers and artisans to ensure that every dish is a true reflection of the season.</li>
            <li><strong>Community Focus:</strong> We are proud to be a part of this vibrant community. We strive to create a welcoming atmosphere where friends, families, and neighbors can come together to share a meal and create lasting memories.</li>
            <li><strong>Sustainability:</strong> We are committed to minimizing our environmental impact. From composting our kitchen scraps to using eco-friendly packaging, we are always looking for ways to operate more sustainably.</li>
          </ul>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
              <img src="https://picsum.photos/id/1015/600/400" alt="Restaurant interior" className="rounded-sm shadow-md" loading="lazy"/>
              <img src="https://picsum.photos/id/103/600/400" alt="Close-up of a dish" className="rounded-sm shadow-md" loading="lazy"/>
          </div>

          <h2>Join Us</h2>
          <p>
            We invite you to join us for a meal and experience the passion and dedication that goes into every dish. Whether you're here for a casual brunch, a celebratory dinner, or a quick coffee, we look forward to welcoming you.
          </p>
        </div>
      </div>
    </>
  );
};

export default About;
