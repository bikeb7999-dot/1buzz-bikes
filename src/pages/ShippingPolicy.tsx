import React from 'react';

const ShippingPolicy = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="prose prose-lg mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Shipping Policy</h1>
        <p className="text-gray-600 mb-8">Last updated: 10 Aug, 2024</p>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Shipping Areas</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We currently ship to all GCC Countries. International shipping is not available at this time, but we're working to expand our shipping areas.
            </p>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-blue-800 text-sm">
                <strong>Note:</strong> We do not ship to P.O. boxes, APO/FPO addresses, or US territories at this time.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Shipping Options & Rates</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-200 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Shipping Method</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Delivery Time</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cost</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Standard Shipping</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">5-7 business days</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">FREE on orders $50+, otherwise $8.99</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Express Shipping</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">2-3 business days</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">$12.99</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Overnight Shipping</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Next business day</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">$24.99</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Processing Time</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Orders are typically processed within 1-2 business days. During peak seasons or promotional periods, processing may take up to 3 business days.
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>Orders placed before 2 PM EST on business days ship the same day</li>
              <li>Orders placed after 2 PM EST ship the next business day</li>
              <li>Weekend and holiday orders are processed the next business day</li>
              <li>Custom or personalized items may require additional processing time</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Order Tracking</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Once your order ships, you'll receive a confirmation email with tracking information. You can track your package using:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>The tracking link in your shipping confirmation email</li>
              <li>Your account dashboard on our website</li>
              <li>Directly on the carrier's website (FedEx, UPS, USPS)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Delivery Information</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Delivery Attempts</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our shipping partners will make up to 3 delivery attempts. If no one is available to receive the package, it will be returned to the local facility for pickup or returned to us.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Signature Requirements</h3>
                <p className="text-gray-600 leading-relaxed">
                  Orders over $100 may require a signature upon delivery for security purposes. Someone must be available to sign for the package.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Package Protection</h3>
                <p className="text-gray-600 leading-relaxed">
                  All packages are insured against loss or damage during transit. If your package arrives damaged, please contact us immediately with photos of the damaged items and packaging.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Special Shipping Considerations</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Temperature-Sensitive Products</h3>
                <p className="text-gray-600 leading-relaxed">
                  Some skincare products may be sensitive to extreme temperatures. During summer months, we may use insulated packaging or delay shipments to prevent product degradation.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Holiday Shipping</h3>
                <p className="text-gray-600 leading-relaxed">
                  During holiday seasons, shipping times may be extended due to increased carrier volume. We recommend ordering early to ensure timely delivery.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Backorders</h3>
                <p className="text-gray-600 leading-relaxed">
                  If an item in your order is backordered, we'll ship available items immediately and send backordered items when they become available at no additional shipping cost.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Shipping Issues</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Lost Packages</h3>
                <p className="text-gray-600 leading-relaxed">
                  If your package shows as delivered but you haven't received it, please check with neighbors and around your property. Contact us within 48 hours if you still can't locate your package.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Incorrect Address</h3>
                <p className="text-gray-600 leading-relaxed">
                  Please ensure your shipping address is correct. We are not responsible for packages shipped to incorrect addresses provided by the customer. Address changes may incur additional fees.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Refused Packages</h3>
                <p className="text-gray-600 leading-relaxed">
                  If you refuse delivery of your package, you will be responsible for the original shipping costs plus return shipping fees.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Contact Us</h2>
            <p className="text-gray-600 leading-relaxed">
              If you have any questions or concerns about our Privacy Policy or how your information is handled, please contact us:
            </p>
            <div className="mt-4 text-gray-600">
              <p className="font-semibold">1BuzzBikes</p>
              <p>📧 Email: <a href="mailto:Contact@1buzzbikes.com" className="text-blue-600 hover:text-blue-700">Contact@1buzzbikes.com</a></p>
              <p>📍 UAE - OMAN - QATAR - SAUDI ARABIA</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ShippingPolicy;