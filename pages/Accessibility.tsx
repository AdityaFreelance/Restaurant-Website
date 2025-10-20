
import React from 'react';
import PageHeader from '../components/PageHeader';

const Accessibility: React.FC = () => {
  return (
    <>
      <PageHeader
        title="Accessibility"
        subtitle="Our Restaurant is committed to providing a welcoming experience for everyone."
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto prose prose-lg text-gray-700">
          <h2>Our Commitment</h2>
          <p>
            At our restaurant, we are committed to ensuring that our physical locations and our digital platforms are accessible to all people, including individuals with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards.
          </p>

          <h3>Website Accessibility</h3>
          <p>
            We aim for our website to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 level AA. These guidelines explain how to make web content more accessible for people with disabilities. Conformance with these guidelines helps make the web more user-friendly for all people.
          </p>
          <p>Our efforts to ensure digital accessibility include:</p>
          <ul>
            <li><strong>Navigability:</strong> Our website is designed to be fully navigable using a keyboard.</li>
            <li><strong>Alt Text:</strong> We provide alternative text for all meaningful images to ensure that users who are blind or have low vision can understand the content.</li>
            <li><strong>Color Contrast:</strong> We have carefully selected a color palette that ensures sufficient contrast between text and its background.</li>
            <li><strong>Semantic HTML:</strong> We use proper HTML structure and ARIA labels where necessary to assist screen readers and other assistive technologies.</li>
            <li><strong>Responsive Design:</strong> Our site is designed to be usable across a wide range of devices and screen sizes.</li>
          </ul>

          <h3>Physical Accessibility</h3>
          <p>
            All of our restaurant locations are designed to be wheelchair accessible, including entrances, dining areas, and restrooms. If you have any specific needs or questions about accessibility at one of our locations, please do not hesitate to contact us ahead of your visit.
          </p>
          
          <h3>Feedback</h3>
          <p>
            We welcome your feedback on the accessibility of our restaurant. If you encounter any accessibility barriers or have suggestions on how we can improve, please let us know:
          </p>
          <ul>
            <li><strong>Email:</strong> <a href="mailto:accessibility@restaurant.com">accessibility@restaurant.com</a></li>
          </ul>
          <p>
            We try to respond to feedback within 5 business days.
          </p>
        </div>
      </div>
    </>
  );
};

export default Accessibility;
