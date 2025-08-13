import React from "react";

export default function ClientDetails({ client, setClient }) {
  return (
    <div className="section">
      <h2>Client Details</h2>
      <input
        type="text"
        placeholder="Client Name"
        value={client.name}
        onChange={(e) => setClient({ ...client, name: e.target.value })}
      />
      <input
        type="text"
        placeholder="Address"
        value={client.address}
        onChange={(e) => setClient({ ...client, address: e.target.value })}
      />
      <input
        type="text"
        placeholder="Phone"
        value={client.phone}
        onChange={(e) => setClient({ ...client, phone: e.target.value })}
      />
      <input
        type="email"
        placeholder="Email"
        value={client.email}
        onChange={(e) => setClient({ ...client, email: e.target.value })}
      />
    </div>
  );
}
