document.addEventListener("DOMContentLoaded", () => {
  addItem();
  addOldItem();
});

function addItem() {
  const container = document.getElementById("itemsContainer");

  const div = document.createElement("div");
  div.className = "item-group";
  div.innerHTML = `
    <input type="text" placeholder="Item Name" name="itemName" />
    <input type="number" placeholder="Quantity" name="itemQty" min="1" />
    <input type="number" placeholder="Unit Price" name="itemPrice" min="0" step="0.01" />
    <button type="button" onclick="removeItem(this)">❌ Remove</button>
  `;
  container.appendChild(div);
}

function addOldItem() {
  const container = document.getElementById("oldItemsContainer");

  const div = document.createElement("div");
  div.className = "item-group";
  div.innerHTML = `
    <input type="text" placeholder="Old Item Name" class="oldItemName" />
    <input type="number" placeholder="Old Item Value" class="oldItemValue" />
    <button type="button" onclick="removeItem(this)">❌ Remove</button>
  `;
  container.appendChild(div);
}

function removeItem(btn) {
  btn.parentElement.remove();
}

document.getElementById("quotationForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const customerName = customerNameValue();
  const contact = contactNumberValue();

  let totalAmount = 0;
  let rows = "";

  const items = document.querySelectorAll("#itemsContainer .item-group");

  items.forEach(item => {
    const name = item.querySelector("[name='itemName']").value.trim();
    const qty = parseFloat(item.querySelector("[name='itemQty']").value);
    const price = parseFloat(item.querySelector("[name='itemPrice']").value);

    if (!name || isNaN(qty) || isNaN(price)) return;

    const total = qty * price;
    totalAmount += total;

    rows += `
      <tr>
        <td>${name}</td>
        <td>${qty}</td>
        <td>₨${price.toFixed(2)}</td>
        <td>₨${total.toFixed(2)}</td>
      </tr>`;
  });

  if (!rows) {
    alert("Please add at least one valid item.");
    return;
  }

  let itemTable = `
    <h4>Quotation Items</h4>
    <table border="1" width="100%" cellspacing="0" cellpadding="8">
      <tr><th>Item</th><th>Qty</th><th>Unit Price</th><th>Total</th></tr>
      ${rows}
      <tr>
        <td colspan="3"><strong>Grand Total</strong></td>
        <td><strong>₨${totalAmount.toFixed(2)}</strong></td>
      </tr>
    </table>`;

  let oldTotal = 0;
  let oldRows = "";

  document.querySelectorAll("#oldItemsContainer .item-group").forEach(item => {
    const name = item.querySelector(".oldItemName").value.trim();
    const value = parseFloat(item.querySelector(".oldItemValue").value);

    if (!name || isNaN(value)) return;

    oldTotal += value;
    oldRows += `<tr><td>${name}</td><td>₨${value.toFixed(2)}</td></tr>`;
  });

  let oldTable = "";
  if (oldRows) {
    oldTable = `
      <h4>Exchange Items</h4>
      <table border="1" width="100%" cellspacing="0" cellpadding="8">
        <tr><th>Item</th><th>Value</th></tr>
        ${oldRows}
        <tr>
          <td><strong>Total Old Value</strong></td>
          <td><strong>₨${oldTotal.toFixed(2)}</strong></td>
        </tr>
      </table>`;
  }

  const date = new Date().toLocaleDateString();

  document.getElementById("quotationResult").innerHTML = `
    <div class="header">
      <div class="left">
        <img src="logo.png" style="width:100px" />
        <p>Hardware & Accessories Dealer</p>
      </div>
      <div class="right">
        <strong>Bilal Ali</strong><br>0330-8696849<br>
        <strong>Date:</strong> ${date}
      </div>
    </div>

    <p><strong>Customer:</strong> ${customerName}</p>
    <p><strong>Contact:</strong> ${contact}</p>

    <h2>Quotation</h2>
    ${itemTable}
    ${oldTable}

    <p><strong>Note:</strong> 15 Days Checking Warranty</p>
  `;

  document.getElementById("output").style.display = "block";
  document.getElementById("invoiceOutput").style.display = "none";
});

function generateInvoice() {
  const content = document.getElementById("quotationResult").innerHTML
    .replace("Quotation", "Invoice");

  document.getElementById("invoiceResult").innerHTML = content;
  document.getElementById("invoiceOutput").style.display = "block";
}

function printContent(id) {
  const win = window.open("", "", "width=900,height=700");
  win.document.write(`<link rel="stylesheet" href="style.css">`);
  win.document.write(document.getElementById(id).innerHTML);
  win.document.close();
  win.print();
}

function downloadPDF(id) {
  const el = document.getElementById(id);

  html2canvas(el, { scale: 2 }).then(canvas => {
    const img = canvas.toDataURL("image/png");
    const pdf = new jspdf.jsPDF("p", "px", "a4");
    const w = pdf.internal.pageSize.getWidth() - 40;
    const h = (canvas.height * w) / canvas.width;

    pdf.addImage(img, "PNG", 20, 20, w, h);
    pdf.save(`${id}.pdf`);
  });
}

function customerNameValue() {
  return document.getElementById("customerName").value.trim();
}

function contactNumberValue() {
  return document.getElementById("contactNumber").value.trim();
}