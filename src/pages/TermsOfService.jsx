export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <header className="bg-black py-10 text-center text-white">
        <h1 className="text-4xl font-bold">Terms of Service</h1>
      </header>

      <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-xl mt-10 mb-20">
        <p className="text-sm text-gray-600 mb-6">
          <strong>Last Updated:</strong> [Add Date]
        </p>

        <h2 className="text-2xl font-semibold mt-8">1. Acceptance of Terms</h2>
        <p className="mt-2">
          By accessing or using our application (“Service”), you agree to be bound
          by these Terms of Service (“Terms”). If you do not agree, you may not use
          the Service.
        </p>

        <h2 className="text-2xl font-semibold mt-8">2. Description of Service</h2>
        <p className="mt-2">
          Our app allows users to connect their Google Account and retrieve Google
          Business Profile, Business Performance, and Places API data for business
          insights and reporting.
        </p>

        <p className="mt-2">
          You understand that we rely on Google APIs, and the availability of some
          features depends on Google’s services.
        </p>

        <h2 className="text-2xl font-semibold mt-8">3. User Eligibility</h2>
        <p className="mt-2">
          You must be at least 13 years old to use this Service. By using the
          Service, you represent and warrant that you meet this requirement.
        </p>

        <h2 className="text-2xl font-semibold mt-8">4. Google Account Login</h2>
        <p className="mt-2">
          Our Service uses Google OAuth for login. By connecting your account, you
          authorize us to access certain Google APIs based on the permissions you
          grant.
        </p>

        <p className="mt-2">
          You may revoke access at any time from your Google Account security
          settings.
        </p>

        <h2 className="text-2xl font-semibold mt-8">5. Use of Google API Data</h2>
        <p className="mt-2">
          We comply with Google API Services User Data Policy, including Limited
          Use Requirements. We do NOT:
        </p>

        <ul className="list-disc ml-6 mt-2">
          <li>Sell or share your Google data</li>
          <li>Use your data for advertising</li>
          <li>Store or use data beyond what is necessary for the Service</li>
          <li>Allow unauthorized human access to your data</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8">6. User Responsibilities</h2>
        <p className="mt-2">You agree not to:</p>
        <ul className="list-disc ml-6 mt-2">
          <li>Misuse or attempt to hack the Service</li>
          <li>Violate Google API policies</li>
          <li>Reverse-engineer any part of the application</li>
          <li>Use the Service for illegal activity</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8">7. Data Storage & Security</h2>
        <p className="mt-2">
          We take reasonable measures to protect your data, including HTTPS,
          encrypted token storage, and secure servers. However, no system is 100%
          secure, and you use the Service at your own risk.
        </p>

        <h2 className="text-2xl font-semibold mt-8">8. Termination</h2>
        <p className="mt-2">
          We may suspend or terminate your access if you violate these Terms or
          engage in misuse of the Service.
        </p>

        <h2 className="text-2xl font-semibold mt-8">9. Third-Party Services</h2>
        <p className="mt-2">
          Our app depends on Google APIs. We are not responsible for outages,
          limitations, or changes in Google services.
        </p>

        <h2 className="text-2xl font-semibold mt-8">10. Limitation of Liability</h2>
        <p className="mt-2">
          To the maximum extent permitted by law, we are not liable for:
        </p>
        <ul className="list-disc ml-6 mt-2">
          <li>Any data loss</li>
          <li>Service downtime</li>
          <li>Incorrect data returned by external APIs</li>
          <li>Unauthorized access beyond our control</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8">11. Changes to Terms</h2>
        <p className="mt-2">
          We may update these Terms occasionally. Continued use of the Service
          means you accept the updated Terms.
        </p>

        <h2 className="text-2xl font-semibold mt-8">12. Contact Information</h2>
        <p className="mt-2">
          If you have questions about these Terms, contact us:
        </p>
        <p className="mt-2 font-semibold">
          Email: [Your Support Email] <br />
          Website: [Your Website URL]
        </p>
      </div>

      <footer className="text-center text-gray-600 py-6">
        © [Your Company Name] — All Rights Reserved.
      </footer>
    </div>
  );
}
