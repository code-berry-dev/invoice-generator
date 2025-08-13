import React, { useState } from "react";
import BusinessDetails from "./components/BusinessDetails";
import ClientDetails from "./components/ClientDetails";
import InvoiceItems from "./components/InvoiceItems";
import TaxAndTotal from "./components/TaxAndTotal";
import InvoiceActions from "./components/InvoiceActions";
import "./App.css";

function App() {
  const [business, setBusiness] = useState({
    name: "",
    address: "",
    phone: "",
    email: ""
  });

  const [client, setClient] = useState({
    name: "",
    address: "",
    phone: "",
    email: ""
  });

  const [items, setItems] = useState([
    { description: "", quantity: 1, price: 0 }
  ]);

  const [taxRate, setTaxRate] = useState(0);

  return (
    <div className="invoice-container">
      <h1>Simple Invoice Generator</h1>
      <div id="invoice">
        <BusinessDetails business={business} setBusiness={setBusiness} />
        <ClientDetails client={client}  setClient={setClient}/>
        <InvoiceItems items={items}  setItems={setItems}/>
        <TaxAndTotal items={items} setTaxRate={setTaxRate} taxRate={taxRate} />
      </div>
      <InvoiceActions business={business} client={client} items={items} taxRate={taxRate} />
    </div>
  );
}

export default App;
