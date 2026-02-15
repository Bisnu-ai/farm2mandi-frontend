import { useNavigate } from "react-router-dom";

export default function How() {
  const navigate = useNavigate();
  const back = () => {
    navigate("/");
  };
  return (
    <section className="bg-green-50 py-16 px-6">
      <button onClick={back} className=" hover cursor-pointer text-2xl">
        🔙
      </button>
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-center text-emerald-800 mb-6">
          How FarmConnect Removes the Middleman
        </h2>

        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-14">
          FarmConnect directly connects farmers with mandi owners, ensuring fair
          prices, transparency, and better profits by eliminating unnecessary
          intermediaries.
        </p>

        {/* Flow */}
        <div className="grid md:grid-cols-3 gap-10">
          {/* Farmer */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-3 text-emerald-700">
              👨‍🌾 Farmer
            </h3>
            <ul className="text-gray-600 space-y-2">
              <li>• Registers on FarmConnect</li>
              <li>• Lists crops with quantity & expected price</li>
              <li>• Gets direct offers from mandi owners</li>
              <li>• No dependency on agents or brokers</li>
            </ul>
          </div>

          {/* Middleman (Removed) */}
          <div className="bg-red-50 border border-red-200 p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-3 text-red-600">
              ❌ Middleman (Removed)
            </h3>
            <ul className="text-gray-600 space-y-2">
              <li>• No commission-based agents</li>
              <li>• No price manipulation</li>
              <li>• No delayed payments</li>
              <li>• No lack of transparency</li>
            </ul>
          </div>

          {/* Mandi Owner */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-3 text-emerald-700">
              🏪 Mandi Owner
            </h3>
            <ul className="text-gray-600 space-y-2">
              <li>• Registers & verifies business</li>
              <li>• Views farmer-listed produce</li>
              <li>• Contacts farmers directly</li>
              <li>• Buys at real market price</li>
            </ul>
          </div>
        </div>

        {/* Transparency Section */}
        <div className="mt-14 bg-white p-8 rounded-xl shadow">
          <h3 className="text-2xl font-semibold mb-4 text-emerald-800">
            🔍 Transparency & Fair Trade
          </h3>
          <p className="text-gray-600 leading-relaxed">
            FarmConnect is a digital marketplace designed to eliminate the gap
            between farmers and mandi owners by enabling direct, transparent
            trade. The platform allows both parties to view real-time produce
            listings, compare prices, and negotiate directly without the
            involvement of middlemen or hidden charges. Through seamless
            communication and instant updates, farmers gain better visibility
            for their produce and can secure fair market prices, while mandi
            owners benefit from reduced procurement costs and faster sourcing.
            The system promotes trust by providing clear pricing, verified
            listings, and transparent deal finalization. By simplifying the
            trading process and ensuring accountability at every step,
            FarmConnect empowers farmers with higher income opportunities and
            helps mandi owners optimize their operations. Ultimately, the
            platform creates a fair, efficient, and technology-driven
            agricultural ecosystem that benefits everyone involved.
          </p>
        </div>
      </div>
    </section>
  );
}
