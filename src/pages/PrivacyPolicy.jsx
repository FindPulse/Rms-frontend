export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <header className="bg-black py-10 text-center text-white">
        <h1 className="text-4xl font-bold">Privacy Policy</h1>
      </header>

      <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-xl mt-10 mb-20">
        <p className="text-sm text-gray-600 mb-6">
          <strong>Last Updated:</strong> [Add Date]
        </p>

        <div className="bg-orange-100 border-l-4 border-orange-500 p-4 rounded mb-8">
          <p>
            Your privacy is important to us. This policy explains what data we
            collect, how we use it, and how we protect it.
          </p>
        </div>

        <h2 className="text-2xl font-semibold mt-8">1. Information We Collect</h2>

        <h3 className="text-xl font-semibold mt-6">1.1 Google Account Information</h3>
        <p className="mt-2">
          When you sign in using Google OAuth, we collect:
        </p>
        <ul className="list-disc ml-6 mt-2">
          <li>Your Google account ID</li>
          <li>Name & email address</li>
          <li>Encrypted OAuth access & refresh tokens</li>
        </ul>

        <h3 className="text-xl font-semibold mt-6">1.2 Google Business Profile Data</h3>
        <p className="mt-2">
          If you grant permissions for the following scopes:
        </p>
        <ul className="list-disc ml-6 mt-2">
          <li>business.manage</li>
          <li>businessprofile.performance</li>
          <li>places</li>
        </ul>
        <p className="mt-2">We may access and display:</p>
        <ul className="list-disc ml-6 mt-2">
          <li>Business profile information</li>
          <li>Reviews & ratings</li>
          <li>Locations & categories</li>
          <li>Performance metrics (views, actions, searches)</li>
        </ul>

        <h3 className="text-xl font-semibold mt-6">1.3 Technical Data</h3>
        <p className="mt-2">We may collect:</p>
        <ul className="list-disc ml-6 mt-2">
          <li>IP address</li>
          <li>Device & browser details</li>
          <li>Usage logs & error logs</li>
          <li>Session cookies</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8">
          2. How We Use Your Information
        </h2>
        <p className="mt-2">We use your data to:</p>
        <ul className="list-disc ml-6 mt-2">
          <li>Authenticate your login</li>
          <li>Display Google Business Profile insights</li>
          <li>Improve app performance & security</li>
          <li>Provide support where necessary</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8">
          3. Google API Limited Use Policy
        </h2>
        <p className="mt-2">We strictly follow Google’s Limited Use requirements:</p>
        <ul className="list-disc ml-6 mt-2">
          <li>No sharing of Google data</li>
          <li>No selling or renting data</li>
          <li>No ads or marketing use</li>
          <li>No unauthorized access or usage</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8">4. Data Sharing</h2>
        <p className="mt-2">
          We do <strong>NOT</strong> share, sell, or rent your data to anyone.  
          Data is only disclosed if required for:
        </p>
        <ul className="list-disc ml-6 mt-2">
          <li>Legal compliance</li>
          <li>Fraud prevention</li>
          <li>User-requested support</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8">5. Data Security</h2>
        <ul className="list-disc ml-6 mt-2">
          <li>HTTPS encryption</li>
          <li>Encrypted token storage</li>
          <li>Server-level security measures</li>
          <li>Access controls & logging</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8">6. Your Rights</h2>
        <p className="mt-2">You can:</p>
        <ul className="list-disc ml-6 mt-2">
          <li>Request data deletion</li>
          <li>Disconnect your Google account</li>
          <li>Revoke access from your Google Security settings</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8">7. Children's Privacy</h2>
        <p className="mt-2">Our service is not intended for children under 13.</p>

        <h2 className="text-2xl font-semibold mt-8">8. Third-Party Services</h2>
        <p className="mt-2">
          Our app uses official Google APIs. All Google data follows Google’s Privacy Policy.
        </p>

        <h2 className="text-2xl font-semibold mt-8">9. Changes to This Policy</h2>
        <p className="mt-2">
          We may update this policy occasionally. Any changes will be displayed on this page.
        </p>

        <h2 className="text-2xl font-semibold mt-8">10. Contact Us</h2>
        <p className="mt-2">
          If you have questions, contact us at:
        </p>
        <p className="mt-2 font-semibold">
          Email: [Your Email] <br />
          Website: [Your Website URL]
        </p>
      </div>

      <footer className="text-center text-gray-600 py-6">
        © [Your Company Name] — All Rights Reserved.
      </footer>
    </div>
  );
}
