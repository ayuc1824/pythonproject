/* ========================================================
   Slip Generation Logic
   ======================================================== */

// Safe helper for HTML escaping
function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

// Format currency
function formatMoney(n) {
  return '₹' + Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 });
}

// Auth state initialization — ensure session exists without breaking or redirect looping
(function authInit() {
  let user = sessionStorage.getItem('pharmacy_user');
  if (!user) {
    user = JSON.stringify({
      username: 'admin',
      name: 'Admin',
      loginTime: new Date().toISOString()
    });
    sessionStorage.setItem('pharmacy_user', user);
  }
  try {
    const parsed = JSON.parse(user);
    const navUser = document.getElementById('navUser');
    if (navUser) navUser.textContent = '👤 ' + (parsed.name || 'Admin');
  } catch (err) {
    console.warn('Auth parse error:', err);
  }
})();


/* --------  State  -------- */

var slipItems = []; // Array of { row, qty }
var currentSlipNumber = '';
window.slipItems = slipItems;


/* --------  Set Default Date  -------- */

(function setDefaultDate() {
  const dateInput = document.getElementById('slipDate');
  if (dateInput) {
    dateInput.value = new Date().toISOString().split('T')[0];
  }
})();


/* ========================================================
   Populate Category Filter & Medicine Catalog
   ======================================================== */

function initSlipPage() {
  const medicineData = (typeof rows !== 'undefined' && Array.isArray(rows)) ? rows : (window.rows || []);

  // Update catalog count badge
  const badge = document.getElementById('medCatalogCount');
  if (badge) {
    badge.textContent = `${medicineData.length} available`;
  }

  // Populate categories dropdown
  const catSelect = document.getElementById('slipCategory');
  if (catSelect && catSelect.options.length <= 1) {
    const categories = [...new Set(medicineData.map(r => r.Category).filter(Boolean))].sort();
    categories.forEach(c => {
      catSelect.add(new Option(c, c));
    });
  }

  // Check if a medicine ID was passed via localStorage from the dashboard
  const preSelectedId = localStorage.getItem('add_to_slip_id');
  if (preSelectedId) {
    localStorage.removeItem('add_to_slip_id');
    const targetIdx = medicineData.findIndex(r => String(r['Item ID']) === String(preSelectedId));
    if (targetIdx !== -1) {
      addToSlip(targetIdx);
    }
  }

  // Render initial catalog
  filterMedicines();
}


/* ========================================================
   Filter & Search Medicines
   ======================================================== */

function filterMedicines() {
  const medicineData = (typeof rows !== 'undefined' && Array.isArray(rows)) ? rows : (window.rows || []);
  const searchEl = document.getElementById('medSearch');
  const catEl = document.getElementById('slipCategory');
  const listEl = document.getElementById('medList');

  if (!listEl) return;

  const query = (searchEl ? searchEl.value : '').toLowerCase().trim();
  const selectedCat = catEl ? catEl.value : '';

  const filtered = medicineData.filter(r => {
    const nameMatch = (r['Medicine Name'] || '').toLowerCase().includes(query);
    const mfgMatch = (r.Manufacturer || '').toLowerCase().includes(query);
    const catMatch = (r.Category || '').toLowerCase().includes(query);
    const matchesSearch = !query || nameMatch || mfgMatch || catMatch;
    const matchesCategory = !selectedCat || r.Category === selectedCat;
    return matchesSearch && matchesCategory;
  });

  if (filtered.length === 0) {
    listEl.innerHTML = `
      <div style="text-align:center;padding:30px 10px;color:#8898aa;font-size:13px;">
        No medicines found matching "<strong>${esc(query)}</strong>"
      </div>
    `;
    return;
  }

  listEl.innerHTML = filtered.map(r => {
    const originalIdx = medicineData.indexOf(r);
    const existing = slipItems.find(s => s.row['Item ID'] === r['Item ID']);
    const isAdded = !!existing;

    return `
      <div class="med-item ${isAdded ? 'in-slip' : ''}">
        <div class="med-item-info">
          <div class="med-item-name">${esc(r['Medicine Name'])}</div>
          <div class="med-item-meta">
            <span class="meta-cat">${esc(r.Category || 'General')}</span>
            <span class="meta-dot">•</span>
            <span class="meta-price">₹${r['Unit Price (INR)']}</span>
            <span class="meta-dot">•</span>
            <span class="meta-stock">Stock: ${r['Current Stock']}</span>
          </div>
        </div>
        <button class="btn-add ${isAdded ? 'added' : ''}"
                onclick="addToSlip(${originalIdx})"
                title="${isAdded ? 'Add one more unit' : 'Add to prescription slip'}">
          ${isAdded ? `✓ Added (${existing.qty}) +` : '+ Add'}
        </button>
      </div>
    `;
  }).join('');
}


/* ========================================================
   Add / Remove / Quantity Modifications
   ======================================================== */

function addToSlip(idx) {
  const medicineData = (typeof rows !== 'undefined' && Array.isArray(rows)) ? rows : (window.rows || []);
  const r = medicineData[idx];
  if (!r) return;

  const existing = slipItems.find(s => s.row['Item ID'] === r['Item ID']);
  if (existing) {
    if (existing.qty < (r['Current Stock'] || 999)) {
      existing.qty++;
    }
  } else {
    slipItems.push({ row: r, qty: 1 });
  }

  renderSlip();
  filterMedicines();
}

function removeFromSlip(index) {
  slipItems.splice(index, 1);
  renderSlip();
  filterMedicines();
}

function changeQty(index, delta) {
  if (!slipItems[index]) return;
  const maxStock = slipItems[index].row['Current Stock'] || 999;
  let newQty = slipItems[index].qty + delta;
  if (newQty < 1) newQty = 1;
  if (newQty > maxStock) newQty = maxStock;
  slipItems[index].qty = newQty;
  renderSlip();
  filterMedicines();
}

function setQtyDirect(index, value) {
  if (!slipItems[index]) return;
  const maxStock = slipItems[index].row['Current Stock'] || 999;
  let val = parseInt(value, 10);
  if (isNaN(val) || val < 1) val = 1;
  if (val > maxStock) val = maxStock;
  slipItems[index].qty = val;
  renderSlip();
  filterMedicines();
}

function clearSlip() {
  if (slipItems.length === 0) return;
  if (confirm('Are you sure you want to clear all added medicines from this slip?')) {
    slipItems = [];
    renderSlip();
    filterMedicines();
  }
}


/* ========================================================
   Render Right-Hand Items Table & Totals
   ======================================================== */

function renderSlip() {
  const tbody = document.getElementById('slipBody');
  const totalsDiv = document.getElementById('slipTotals');
  if (!tbody) return;

  if (slipItems.length === 0) {
    tbody.innerHTML = `
      <tr class="empty-row" id="emptyRow">
        <td colspan="7">
          <div class="empty-state-box">
            <span class="empty-icon">💊</span>
            <p><strong>No medicines added to the slip yet</strong></p>
            <p class="empty-hint">Search or pick medicines from the left catalog and click "+ Add"</p>
          </div>
        </td>
      </tr>
    `;
    if (totalsDiv) totalsDiv.style.display = 'none';
    return;
  }

  tbody.innerHTML = slipItems.map((item, i) => {
    const r = item.row;
    const unitPrice = Number(r['Unit Price (INR)']) || 0;
    const itemTotal = unitPrice * item.qty;
    const maxStock = r['Current Stock'] || 999;

    return `
      <tr>
        <td class="text-center text-muted">${i + 1}</td>
        <td>
          <div class="table-med-name">${esc(r['Medicine Name'])}</div>
          <div class="table-med-mfg">${esc(r.Manufacturer || '')}</div>
        </td>
        <td><span class="category-tag">${esc(r.Category || 'General')}</span></td>
        <td>₹${unitPrice.toLocaleString('en-IN')}</td>
        <td>
          <div class="qty-control-group">
            <button class="btn-qty" onclick="changeQty(${i}, -1)">−</button>
            <input type="number" class="qty-input" value="${item.qty}" min="1" max="${maxStock}"
                   onchange="setQtyDirect(${i}, this.value)">
            <button class="btn-qty" onclick="changeQty(${i}, 1)">+</button>
          </div>
        </td>
        <td class="table-item-total">₹${itemTotal.toLocaleString('en-IN')}</td>
        <td class="text-center">
          <button class="btn-remove-row" onclick="removeFromSlip(${i})" title="Remove item">✕</button>
        </td>
      </tr>
    `;
  }).join('');

  // Calculations
  const subtotal = slipItems.reduce((acc, item) => {
    return acc + (Number(item.row['Unit Price (INR)']) || 0) * item.qty;
  }, 0);

  const gst = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + gst;
  const totalUnits = slipItems.reduce((acc, item) => acc + item.qty, 0);

  document.getElementById('itemsCount').textContent = `${slipItems.length} (${totalUnits} units)`;
  document.getElementById('subtotal').textContent = formatMoney(subtotal);
  document.getElementById('gst').textContent = formatMoney(gst);
  document.getElementById('grandTotal').textContent = formatMoney(grandTotal);

  if (totalsDiv) totalsDiv.style.display = 'block';
}


/* ========================================================
   Generate Slip Modal
   ======================================================== */

function generateSlip() {
  if (slipItems.length === 0) {
    alert('Please select and add at least one medicine from the catalog first.');
    return;
  }

  // Patient & Doctor Information
  const patientName = document.getElementById('patientName').value.trim() || 'Walk-in Patient';
  const patientAge = document.getElementById('patientAge').value.trim() || '—';
  const doctorName = document.getElementById('doctorName').value.trim() || 'Attending Physician';
  const patientPhone = document.getElementById('patientPhone').value.trim() || '—';
  const slipDate = document.getElementById('slipDate').value || new Date().toISOString().split('T')[0];
  const paymentMode = document.getElementById('paymentMode') ? document.getElementById('paymentMode').value : 'Cash';

  currentSlipNumber = 'RX-' + new Date().getFullYear() + '-' + Math.floor(100000 + Math.random() * 900000);

  const subtotal = slipItems.reduce((acc, item) => {
    return acc + (Number(item.row['Unit Price (INR)']) || 0) * item.qty;
  }, 0);
  const gst = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + gst;
  const nowTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

  const modalContent = document.getElementById('modalSlipContent');
  if (!modalContent) return;

  modalContent.innerHTML = `
    <div class="receipt-card" id="receiptPrintTarget">
      <!-- Receipt Header -->
      <div class="receipt-header">
        <div class="rx-symbol">℞</div>
        <h2>CITY PHARMA &amp; HEALTHCARE</h2>
        <p class="receipt-subtitle">Licensed Retail Pharmacy • DL No: DL-2024/78901</p>
        <p class="receipt-address">102 Medical Enclave, Hospital Road • Helpline: +91 98000 12345</p>
      </div>

      <div class="receipt-meta-grid">
        <div class="meta-item">
          <span class="meta-lbl">Slip / Invoice No:</span>
          <strong>${currentSlipNumber}</strong>
        </div>
        <div class="meta-item">
          <span class="meta-lbl">Date &amp; Time:</span>
          <span>${slipDate} • ${nowTime}</span>
        </div>
        <div class="meta-item">
          <span class="meta-lbl">Patient Name:</span>
          <strong>${esc(patientName)}</strong>
        </div>
        <div class="meta-item">
          <span class="meta-lbl">Age / Gender:</span>
          <span>${esc(patientAge)}</span>
        </div>
        <div class="meta-item">
          <span class="meta-lbl">Prescribing Doctor:</span>
          <span>${esc(doctorName)}</span>
        </div>
        <div class="meta-item">
          <span class="meta-lbl">Contact / Phone:</span>
          <span>${esc(patientPhone)}</span>
        </div>
      </div>

      <!-- Items Table -->
      <table class="receipt-items-table">
        <thead>
          <tr>
            <th style="width:30px">#</th>
            <th>Medicine Description</th>
            <th>Category</th>
            <th style="text-align:right">Price</th>
            <th style="text-align:center">Qty</th>
            <th style="text-align:right">Total</th>
          </tr>
        </thead>
        <tbody>
          ${slipItems.map((item, idx) => {
            const price = Number(item.row['Unit Price (INR)']) || 0;
            const itemSum = price * item.qty;
            return `
              <tr>
                <td>${idx + 1}</td>
                <td>
                  <strong>${esc(item.row['Medicine Name'])}</strong>
                  <div style="font-size:11px;color:#666">${esc(item.row.Manufacturer || '')}</div>
                </td>
                <td><span style="font-size:11px;color:#555">${esc(item.row.Category || '')}</span></td>
                <td style="text-align:right">₹${price.toLocaleString('en-IN')}</td>
                <td style="text-align:center">${item.qty}</td>
                <td style="text-align:right">₹${itemSum.toLocaleString('en-IN')}</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>

      <!-- Summary & Total -->
      <div class="receipt-totals-box">
        <div class="receipt-totals-row">
          <span>Subtotal:</span>
          <span>₹${subtotal.toLocaleString('en-IN')}</span>
        </div>
        <div class="receipt-totals-row">
          <span>GST / Taxes (5%):</span>
          <span>₹${gst.toLocaleString('en-IN')}</span>
        </div>
        <div class="receipt-totals-row">
          <span>Payment Mode:</span>
          <span class="badge-pay">${esc(paymentMode)}</span>
        </div>
        <div class="receipt-totals-row receipt-grand">
          <span>Amount Payable:</span>
          <span>₹${grandTotal.toLocaleString('en-IN')}</span>
        </div>
      </div>

      <!-- Signatures -->
      <div class="receipt-footer">
        <div class="receipt-disclaimer">
          * Medicines once sold will be taken back or exchanged only within 7 days with original receipt and intact seal.
        </div>
        <div class="receipt-signatures">
          <div class="sig-block">
            <div class="sig-line"></div>
            <span>Patient / Attendant</span>
          </div>
          <div class="sig-block">
            <div class="sig-line"></div>
            <span>Authorized Pharmacist</span>
          </div>
        </div>
      </div>
    </div>
  `;

  // Open modal
  const modal = document.getElementById('slipModal');
  if (modal) {
    modal.style.display = 'flex';
  }
}

function closeSlipModal() {
  const modal = document.getElementById('slipModal');
  if (modal) {
    modal.style.display = 'none';
  }
}

function handleBackdropClick(e) {
  if (e.target && e.target.id === 'slipModal') {
    closeSlipModal();
  }
}


/* ========================================================
   Print & Download Actions
   ======================================================== */

function printModalSlip() {
  const target = document.getElementById('receiptPrintTarget');
  if (!target) return;

  const printArea = document.getElementById('printArea');
  if (printArea) {
    printArea.innerHTML = target.innerHTML;
  }
  window.print();
}

function printSlip() {
  if (slipItems.length === 0) {
    alert('Please add at least one medicine before printing.');
    return;
  }
  generateSlip();
  setTimeout(() => {
    printModalSlip();
  }, 300);
}

function downloadSlipTxt() {
  if (slipItems.length === 0) return;

  const patientName = document.getElementById('patientName').value.trim() || 'Walk-in Patient';
  const doctorName = document.getElementById('doctorName').value.trim() || 'Attending Physician';
  const slipDate = document.getElementById('slipDate').value || new Date().toISOString().split('T')[0];
  const paymentMode = document.getElementById('paymentMode') ? document.getElementById('paymentMode').value : 'Cash';

  const subtotal = slipItems.reduce((acc, item) => acc + (Number(item.row['Unit Price (INR)']) || 0) * item.qty, 0);
  const gst = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + gst;

  let txt = `==========================================================\n`;
  txt += `            CITY PHARMA & HEALTHCARE\n`;
  txt += `      Prescription Bill & Cash Receipt\n`;
  txt += `==========================================================\n`;
  txt += `Invoice No : ${currentSlipNumber || 'RX-DRAFT'}\n`;
  txt += `Date       : ${slipDate}\n`;
  txt += `Patient    : ${patientName}\n`;
  txt += `Doctor     : ${doctorName}\n`;
  txt += `Payment    : ${paymentMode}\n`;
  txt += `----------------------------------------------------------\n`;
  txt += ` #  Item Name                   Qty   Price      Total\n`;
  txt += `----------------------------------------------------------\n`;

  slipItems.forEach((item, i) => {
    const name = item.row['Medicine Name'].padEnd(25).slice(0, 25);
    const qty = String(item.qty).padStart(4);
    const price = ('₹' + item.row['Unit Price (INR)']).padStart(8);
    const tot = ('₹' + (item.row['Unit Price (INR)'] * item.qty)).padStart(10);
    txt += `${String(i + 1).padStart(2)}  ${name} ${qty} ${price} ${tot}\n`;
  });

  txt += `----------------------------------------------------------\n`;
  txt += `Subtotal                           : ₹${subtotal.toLocaleString('en-IN')}\n`;
  txt += `GST / Taxes (5%)                   : ₹${gst.toLocaleString('en-IN')}\n`;
  txt += `GRAND TOTAL                        : ₹${grandTotal.toLocaleString('en-IN')}\n`;
  txt += `==========================================================\n`;
  txt += `Thank you for choosing City Pharma! Wish you good health.\n`;

  const blob = new Blob([txt], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `Prescription_Slip_${currentSlipNumber || 'RX'}.txt`;
  a.click();
  URL.revokeObjectURL(a.href);
}


/* ========================================================
   Logout
   ======================================================== */

function logout() {
  sessionStorage.removeItem('pharmacy_user');
  window.location.href = 'login.html';
}


/* ========================================================
   Bootstrap on DOM Ready
   ======================================================== */

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSlipPage);
} else {
  initSlipPage();
}
