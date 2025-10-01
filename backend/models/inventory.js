// In-memory storage (replace with database in production)
let inventoryItems = [
  {
    id: 1,
    name: 'Laptop',
    category: 'Electronics',
    quantity: 15,
    price: 999.99,
    supplier: 'TechCorp',
    reorderLevel: 5,
    lastUpdated: '2024-01-15'
  },
  {
    id: 2,
    name: 'Office Chair',
    category: 'Furniture',
    quantity: 8,
    price: 199.99,
    supplier: 'Comfort Inc',
    reorderLevel: 3,
    lastUpdated: '2024-01-14'
  },
  {
    id: 3,
    name: 'Notebook',
    category: 'Stationery',
    quantity: 50,
    price: 4.99,
    supplier: 'PaperWorks',
    reorderLevel: 20,
    lastUpdated: '2024-01-16'
  }
];

let nextId = 4;

class Inventory {
  static getAll() {
    return inventoryItems;
  }

  static getById(id) {
    return inventoryItems.find(item => item.id === parseInt(id));
  }

  static create(itemData) {
    const newItem = {
      id: nextId++,
      ...itemData,
      lastUpdated: new Date().toISOString().split('T')[0]
    };
    inventoryItems.push(newItem);
    return newItem;
  }

  static update(id, updateData) {
    const index = inventoryItems.findIndex(item => item.id === parseInt(id));
    if (index === -1) return null;

    inventoryItems[index] = {
      ...inventoryItems[index],
      ...updateData,
      lastUpdated: new Date().toISOString().split('T')[0],
      id: parseInt(id)
    };
    return inventoryItems[index];
  }

  static delete(id) {
    const index = inventoryItems.findIndex(item => item.id === parseInt(id));
    if (index === -1) return false;

    inventoryItems.splice(index, 1);
    return true;
  }

  static search(query) {
    const lowerQuery = query.toLowerCase();
    return inventoryItems.filter(item =>
      item.name.toLowerCase().includes(lowerQuery) ||
      item.category.toLowerCase().includes(lowerQuery) ||
      item.supplier.toLowerCase().includes(lowerQuery)
    );
  }

  static getCategories() {
    const categories = [...new Set(inventoryItems.map(item => item.category))];
    return categories;
  }
}

module.exports = Inventory;