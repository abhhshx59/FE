import { useState } from "react";
import { FaTag } from "react-icons/fa";
import "./Offer.css";
import Counter from "../components/Counter";

const OFFER_TABS = ["All Offers", "Flat OFF"];

const OFFERS = [
  {
    id: 1,
    type: "Flat OFF",
    audience: "For All Users",
    title: "Get Free Chocolava Cake worth ₹98",
    code: "FREETREAT",
  },
  {
    id: 2,
    type: "Flat OFF",
    audience: "Orders above ₹299",
    title: "Flat ₹75 OFF on Burgers & Wraps",
    code: "CRUNCH75",
  },
];

export default function Offer() {
  const [activeTab, setActiveTab] = useState("All Offers");
  const [copiedId, setCopiedId] = useState(null);

  const visibleOffers =
    activeTab === "All Offers"
      ? OFFERS
      : OFFERS.filter((offer) => offer.type === activeTab);

  const handleCopyCode = async (id, code) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopiedId(id);
    setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 1800);
  };

  return (
    <div className="offers-page">
      <div className="filter-pills">
        {OFFER_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            className={activeTab === tab ? "pill-btn active" : "pill-btn"}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <h2 className="offers-heading">
        {activeTab === "All Offers" ? "Flat OFF" : activeTab}
      </h2>

      <div className="offers-grid">
        {visibleOffers.map((offer) => {
          const isCopied = copiedId === offer.id;

          return (
            <div className="offer-card" key={offer.id}>
              <div className="offer-badge">
                <FaTag />
              </div>

              <p className="offer-audience">{offer.audience}</p>
              <h3 className="offer-title">{offer.title}</h3>

              <button
                type="button"
                className={isCopied ? "coupon-box copied" : "coupon-box"}
                onClick={() => handleCopyCode(offer.id, offer.code)}
                title="Click to copy coupon code"
              >
                {isCopied ? "Copied!" : offer.code}
              </button>
            </div>
          );
        })}
      </div>

      <Counter />
    </div>
  );
}
