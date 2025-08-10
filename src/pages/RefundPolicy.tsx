import React from 'react';

const RefundPolicy = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="prose prose-lg mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Refund Policy</h1>
        <p className="text-gray-600 mb-8">Effective Date: August 10, 2025</p>

        <div className="space-y-8">
          <section>
            <p className="text-gray-600 leading-relaxed mb-6">
              At 1BuzzBikes, your satisfaction is our priority. If you're not completely satisfied with your purchase, we're here to help. Please read our Refund Policy carefully to understand your rights and how to proceed with a return or refund request.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Eligibility for Refunds</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              You are eligible for a refund if:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>The item was purchased from 1BuzzBikes.com</li>
              <li>You submit your request within 90 days of the original purchase date</li>
              <li>The item is unused, unassembled, and in the original packaging</li>
              <li>You provide proof of purchase (order number, receipt, or email confirmation)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Non-Refundable Items</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Unfortunately, we cannot offer refunds on:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>Items returned after 90 days</li>
              <li>Used, damaged, or altered products not due to manufacturing defect</li>
              <li>Gift cards or downloadable products</li>
              <li>Custom or special-order items</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Refund Process</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Contact Us:</h3>
                <p className="text-gray-600 leading-relaxed">
                  Start by reaching out to our support team via the contact information below.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Provide Details:</h3>
                <p className="text-gray-600 leading-relaxed">
                  Include your order number, product name, reason for return, and any supporting images (if applicable).
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Return Instructions:</h3>
                <p className="text-gray-600 leading-relaxed">
                  We will send you detailed instructions on how and where to return the item.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Inspection:</h3>
                <p className="text-gray-600 leading-relaxed">
                  Once we receive and inspect the returned item, we will notify you of the refund status.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Refund Issuance:</h3>
                <p className="text-gray-600 leading-relaxed">
                  If approved, your refund will be processed to your original payment method within 7–14 business days.
                </p>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed mt-4">
              <strong>Please note:</strong> Return shipping costs are the responsibility of the customer unless the return is due to an error or defect on our part.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Exchanges</h2>
            <p className="text-gray-600 leading-relaxed">
              If you'd like to exchange an item, please contact us. We will assist you with selecting the right replacement and guide you through the exchange process.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Damaged or Defective Items</h2>
            <p className="text-gray-600 leading-relaxed">
              If you receive a product that is damaged or defective, please contact us within 7 days of delivery. We'll provide a replacement or full refund at no additional cost.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Us</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              If you have any questions or concerns about our Refund Policy or how your information is handled, please contact us:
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

export default RefundPolicy;