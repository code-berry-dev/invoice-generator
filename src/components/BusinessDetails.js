import React from "react";

export default function BusinessDetails({ business, setBusiness }) {
  return (
    <div className="section">
      <h2>Business Details</h2>
      <input
        type="text"
        placeholder="Business Name"
        value={business.name}
        onChange={(e) => setBusiness({ ...business, name: e.target.value })}
      />
      <input
        type="text"
        placeholder="Address"
        value={business.address}
        onChange={(e) => setBusiness({ ...business, address: e.target.value })}
      />
      <input
        type="text"
        placeholder="Phone"
        value={business.phone}
        onChange={(e) => setBusiness({ ...business, phone: e.target.value })}
      />
      <input
        type="email"
        placeholder="Email"
        value={business.email}
        onChange={(e) => setBusiness({ ...business, email: e.target.value })}
      />
    </div>
  );
}
