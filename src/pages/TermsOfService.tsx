import React from 'react';

const TermsOfService = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="prose prose-lg mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Terms of Service</h1>
        <p className="text-gray-600 mb-8">Effective Date: August 10, 2025</p>

        <div className="space-y-8">
          <section>
            <p className="text-gray-600 leading-relaxed mb-6">
              Welcome to 1BuzzBikes.com ("we," "our," "us"). By accessing or using our website, you agree to be bound by the following Terms of Service. Please read these terms carefully before using our site or purchasing from us.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              If you do not agree to these terms, please do not use our website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Use of Our Website</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>By using 1BuzzBikes.com, you confirm that you are at least the age of majority in your country or region, or you have obtained consent from a parent or guardian.</li>
              <li>You agree not to use our products or services for any unlawful or unauthorized purposes.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Products and Services</h2>
            <p className="text-gray-600 leading-relaxed">
              We make every effort to display the most accurate product information, including descriptions, pricing, and availability. However, we do not guarantee that all information is error-free. We reserve the right to correct errors, update information, or cancel orders if any information is inaccurate at any time without prior notice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Orders and Payment</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>By placing an order, you agree to provide accurate and complete payment and shipping information. We reserve the right to refuse or cancel any order at our discretion.</li>
              <li>Accepted payment methods will be shown during the checkout process.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Shipping and Delivery</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>Shipping times and costs vary depending on the destination and shipping method selected. Estimated delivery times are provided for convenience and are not guaranteed.</li>
              <li>We are not responsible for delays caused by carriers or customs clearance.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Returns and Refunds</h2>
            <p className="text-gray-600 leading-relaxed">
              Please refer to our Refund Policy for detailed information on how we handle returns and refunds. We offer a 90-day refund window for eligible products.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Intellectual Property</h2>
            <p className="text-gray-600 leading-relaxed">
              All content on this website, including logos, text, graphics, images, and product designs, is the property of 1BuzzBikes or its licensors and is protected by intellectual property laws. You may not reproduce, modify, or distribute any part of our website without prior written permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Limitation of Liability</h2>
            <p className="text-gray-600 leading-relaxed">
              To the fullest extent permitted by law, 1BuzzBikes shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use of our website or products.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Third-Party Links</h2>
            <p className="text-gray-600 leading-relaxed">
              Our website may contain links to third-party websites. These are provided for your convenience, and we do not endorse or assume responsibility for any third-party content, services, or products.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Changes to Terms</h2>
            <p className="text-gray-600 leading-relaxed">
              We reserve the right to modify or update these Terms of Service at any time. Any changes will take effect immediately upon posting to the website. Your continued use of our site after changes have been posted constitutes acceptance of those changes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Governing Law</h2>
            <p className="text-gray-600 leading-relaxed">
              These Terms of Service are governed by the laws of the jurisdictions in which we operate, including the UAE, Oman, Qatar, and Saudi Arabia. Any disputes shall be handled in accordance with local laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Us</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              If you have any questions or concerns about our Refund Policy, Terms of Service, or how your information is handled, please contact us:
            </p>
            <div className="text-gray-600">
              <p className="font-semibold">1BuzzBikes</p>
              <p>📧 Email: <a href="mailto:Contact@1buzzbikes.com" className="text-blue-600 hover:text-blue-700">Contact@1buzzbikes.com</a></p>
              <p>📍 UAE - Oman - Qatar - Saudi Arabia</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;