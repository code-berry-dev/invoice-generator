import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function InvoiceActions({ business, client, items, taxRate }) {
  const generatePDF = () => {
    const doc = new jsPDF();

    // Business & Client details side by side
    doc.setFontSize(14);
    doc.text("Invoice", 105, 15, { align: "center" });

    doc.setFontSize(10);
    doc.text("From:", 15, 30);
    doc.text([
      business.name,
      business.address,
      business.phone,
      business.email
    ].filter(Boolean), 15, 35);

    doc.text("Bill To:", 130, 30);
    doc.text([
      client.name,
      client.address,
      client.phone,
      client.email
    ].filter(Boolean), 130, 35);

    // Product Table
    autoTable(doc, {
      startY: 60,
      head: [["Description", "Quantity", "Price", "Total"]],
      body: items.map(item => [
        item.description,
        item.quantity,
        item.price.toFixed(2),
        (item.quantity * item.price).toFixed(2)
      ]),
    });

    // Tax and Total
    const subtotal = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
    const tax = subtotal * (taxRate / 100);
    const total = subtotal + tax;

    let finalY = doc.lastAutoTable.finalY || 90;
    doc.text(`Subtotal: ${subtotal.toFixed(2)}`, 150, finalY + 10);
    doc.text(`Tax (${taxRate}%): ${tax.toFixed(2)}`, 150, finalY + 20);
    doc.text(`Total: ${total.toFixed(2)}`, 150, finalY + 30);

    doc.save("invoice.pdf");
  };

  // Print with a clean layout
  const printInvoice = () => {
    const printWindow = window.open("", "", "width=800,height=900");
    printWindow.document.write(`
      <html>
        <head>
          <title>Print Invoice</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 40px; }
            .row { display: flex; justify-content: space-between; }
            .col { width: 45%; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
            .totals { margin-top: 20px; float: right; }
          </style>
        </head>
        <body>
          <h2 style="text-align:center;">Invoice</h2>
          <div class="row">
            <div class="col">
              <strong>From:</strong><br/>
              ${business.name}<br/>
              ${business.address}<br/>
              ${business.phone}<br/>
              ${business.email}
            </div>
            <div class="col">
              <strong>Bill To:</strong><br/>
              ${client.name}<br/>
              ${client.address}<br/>
              ${client.phone}<br/>
              ${client.email}
            </div>
          </div>
          <table>
            <thead>
              <tr>
                <th>Description</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              ${items.map(item => `
                <tr>
                  <td>${item.description}</td>
                  <td>${item.quantity}</td>
                  <td>${item.price.toFixed(2)}</td>
                  <td>${(item.quantity * item.price).toFixed(2)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
          <div class="totals">
            <div>Subtotal: ${items.reduce((sum, item) => sum + item.quantity * item.price, 0).toFixed(2)}</div>
            <div>Tax (${taxRate}%): ${(items.reduce((sum, item) => sum + item.quantity * item.price, 0) * (taxRate / 100)).toFixed(2)}</div>
            <div><strong>Total: ${(items.reduce((sum, item) => sum + item.quantity * item.price, 0) * (1 + taxRate / 100)).toFixed(2)}</strong></div>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
  };

  return (
    <div className="section">
      <button onClick={generatePDF}>📄 Download PDF</button>
      <button onClick={printInvoice}>🖨️ Print Invoice</button>
    </div>
  );
}
