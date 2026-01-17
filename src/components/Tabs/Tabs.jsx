"use client";

const TABS = [
  { id: "marketing", label: "Marketing Strategy" },
  { id: "content", label: "Content Production" },
  { id: "website", label: "Website Design" },
  { id: "paid", label: "Paid Ads" },
  { id: "branding", label: "Branding" },
];

export default function Tabs({ activeTab, setActiveTab }) {
  return (
    <div className="case-tabs">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          className={`case-tab ${activeTab === tab.id ? "active" : ""}`}
          onClick={() => setActiveTab(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
