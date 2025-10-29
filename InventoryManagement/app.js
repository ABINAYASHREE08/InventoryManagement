const form = document.getElementById('itemForm');
const tableBody = document.querySelector('#inventoryTable tbody');
const searchInput = document.getElementById('search');
let inventory = JSON.parse(localStorage.getItem('inventory') || '[]');

function saveInventory() {
  localStorage.setItem('inventory', JSON.stringify(inventory));
}

function renderTable() {
  const filter = searchInput.value.toLowerCase();
  tableBody.innerHTML = '';
  inventory
    .filter(item =>
      item.name.toLowerCase().includes(filter) ||
      item.sku.toLowerCase().includes(filter)
    )
    .forEach(item => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${item.sku}</td>
        <td>${item.name}</td>
        <td>${item.category}</td>
        <td>${item.quantity}</td>
        <td>${item.price}</td>
        <td>${item.supplier}</td>
        <td>${item.location}</td>
        <td>
          <button onclick="editItem('${item.sku}')">Edit</button>
          <button onclick="deleteItem('${item.sku}')">Delete</button>
        </td>
      `;
      tableBody.appendChild(tr);
    });
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const item = {
    name: document.getElementById('name').value,
    sku: document.getElementById('sku').value,
    category: document.getElementById('category').value,
    quantity: document.getElementById('quantity').value,
    supplier: document.getElementById('supplier').value,
    price: document.getElementById('price').value,
    location: document.getElementById('location').value,
  };
  const existing = inventory.find(i => i.sku === item.sku);
  if (existing) {
    Object.assign(existing, item);
  } else {
    inventory.push(item);
  }
  saveInventory();
  renderTable();
  form.reset();
});

function deleteItem(sku) {
  if (!confirm('Delete this item?')) return;
  inventory = inventory.filter(i => i.sku !== sku);
  saveInventory();
  renderTable();
}

function editItem(sku) {
  const item = inventory.find(i => i.sku === sku);
  for (const key in item) {
    if (document.getElementById(key)) {
      document.getElementById(key).value = item[key];
    }
  }
}

searchInput.addEventListener('input', renderTable);
renderTable();
