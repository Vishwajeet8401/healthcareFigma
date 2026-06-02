# CRUD Implementation Guide for MediCare Pro

## Standard Pattern for All Modules

### 1. Required State Variables

```typescript
// Modal states
const [showAddModal, setShowAddModal] = useState(false);
const [showEditModal, setShowEditModal] = useState(false);
const [showDeleteDialog, setShowDeleteDialog] = useState(false);

// Data management
const [selectedItem, setSelectedItem] = useState<ItemType | null>(null);
const [itemToDelete, setItemToDelete] = useState<ItemType | null>(null);

// Search & Filter
const [searchQuery, setSearchQuery] = useState('');
const [filterStatus, setFilterStatus] = useState<string>('all');
const [filterType, setFilterType] = useState<string>('all');
```

### 2. Required Imports

```typescript
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  X,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { DeleteConfirmDialog } from './shared/DeleteConfirmDialog';
```

### 3. Action Handlers

```typescript
// Add new item
const handleAdd = () => {
  setShowAddModal(true);
};

// Edit existing item
const handleEdit = (item: ItemType) => {
  setSelectedItem(item);
  setShowEditModal(true);
};

// Delete with confirmation
const handleDeleteClick = (item: ItemType) => {
  setItemToDelete(item);
  setShowDeleteDialog(true);
};

const handleDeleteConfirm = () => {
  if (itemToDelete) {
    // Perform delete operation
    console.log('Deleting:', itemToDelete);
    // In real app: API call or state update
    setItemToDelete(null);
  }
};

// Search functionality
const filteredItems = items.filter(item => {
  const matchesSearch = 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.id.toLowerCase().includes(searchQuery.toLowerCase());
  const matchesFilter = filterStatus === 'all' || item.status === filterStatus;
  return matchesSearch && matchesFilter;
});
```

### 4. UI Components Structure

#### A. Header with Action Buttons

```tsx
<motion.div className="flex items-center justify-between mb-8">
  <div className="flex items-center gap-4">
    {/* Icon and Title */}
  </div>
  <div className="flex gap-3">
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleAdd}
      className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl shadow-lg"
    >
      <Plus size={20} />
      <span>Add New</span>
    </motion.button>
  </div>
</motion.div>
```

#### B. Search and Filter Bar

```tsx
<div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
  <div className="flex flex-col md:flex-row gap-4">
    {/* Search Input */}
    <div className="flex-1 relative">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
      <input
        type="text"
        placeholder="Search..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full pl-12 pr-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
      />
    </div>
    
    {/* Filter Buttons */}
    <select
      value={filterStatus}
      onChange={(e) => setFilterStatus(e.target.value)}
      className="px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
    >
      <option value="all">All Status</option>
      <option value="active">Active</option>
      <option value="inactive">Inactive</option>
    </select>
  </div>
</div>
```

#### C. Data Table with Actions

```tsx
<table className="w-full">
  <thead>
    <tr className="border-b border-slate-200">
      <th className="text-left py-3 px-4 text-slate-600 text-sm">ID</th>
      <th className="text-left py-3 px-4 text-slate-600 text-sm">Name</th>
      <th className="text-left py-3 px-4 text-slate-600 text-sm">Status</th>
      <th className="text-left py-3 px-4 text-slate-600 text-sm">Actions</th>
    </tr>
  </thead>
  <tbody>
    {filteredItems.map((item, index) => (
      <motion.tr
        key={item.id}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.05 }}
        whileHover={{ backgroundColor: 'rgba(241, 245, 249, 0.5)' }}
        className="border-b border-slate-100"
      >
        <td className="py-4 px-4">{item.id}</td>
        <td className="py-4 px-4">{item.name}</td>
        <td className="py-4 px-4">
          <span className={`px-3 py-1 rounded-full text-xs ${
            item.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
          }`}>
            {item.status}
          </span>
        </td>
        <td className="py-4 px-4">
          <div className="flex gap-2">
            {/* View Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200"
              title="View"
            >
              <Eye size={16} />
            </motion.button>
            
            {/* Edit Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleEdit(item)}
              className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200"
              title="Edit"
            >
              <Edit size={16} />
            </motion.button>
            
            {/* Delete Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleDeleteClick(item)}
              className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
              title="Delete"
            >
              <Trash2 size={16} />
            </motion.button>
          </div>
        </td>
      </motion.tr>
    ))}
  </tbody>
</table>
```

#### D. Add Modal

```tsx
<AnimatePresence>
  {showAddModal && (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                <Plus size={28} className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl text-white">Add New Item</h2>
                <p className="text-white/80 text-sm">Create a new record</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowAddModal(false)}
              className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center"
            >
              <X size={24} className="text-white" />
            </motion.button>
          </div>
        </div>

        {/* Form Content */}
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm text-slate-600 mb-2">Field Name *</label>
            <input
              type="text"
              placeholder="Enter value"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          {/* Add more form fields */}
        </div>

        {/* Footer */}
        <div className="bg-slate-50 p-6 border-t border-slate-200 flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowAddModal(false)}
            className="flex-1 px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-xl"
          >
            Cancel
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl shadow-lg"
          >
            <span className="flex items-center justify-center gap-2">
              <CheckCircle size={20} />
              Add Item
            </span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  )}
</AnimatePresence>
```

#### E. Edit Modal

```tsx
<AnimatePresence>
  {showEditModal && selectedItem && (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                <Edit size={28} className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl text-white">Edit Item</h2>
                <p className="text-white/80 text-sm">Update record details</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                setShowEditModal(false);
                setSelectedItem(null);
              }}
              className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center"
            >
              <X size={24} className="text-white" />
            </motion.button>
          </div>
        </div>

        {/* Form Content with Pre-filled Data */}
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm text-slate-600 mb-2">Field Name *</label>
            <input
              type="text"
              defaultValue={selectedItem.name}
              placeholder="Enter value"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {/* Add more pre-filled form fields */}
        </div>

        {/* Footer */}
        <div className="bg-slate-50 p-6 border-t border-slate-200 flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              setShowEditModal(false);
              setSelectedItem(null);
            }}
            className="flex-1 px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-xl"
          >
            Cancel
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl shadow-lg"
          >
            <span className="flex items-center justify-center gap-2">
              <CheckCircle size={20} />
              Update Item
            </span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  )}
</AnimatePresence>
```

#### F. Delete Confirmation Dialog

```tsx
<DeleteConfirmDialog
  isOpen={showDeleteDialog}
  onClose={() => {
    setShowDeleteDialog(false);
    setItemToDelete(null);
  }}
  onConfirm={handleDeleteConfirm}
  title="Delete Item"
  message="Are you sure you want to delete this item? This action cannot be undone."
  itemName={itemToDelete?.name}
/>
```

---

## Modules to Update

### Priority 1 - Recently Added Modules (Missing Edit & Delete)

1. **Radiology & Imaging** - `/components/RadiologyImaging.tsx`
2. **Pharmacy Management** - `/components/PharmacyManagement.tsx`
3. **Billing & Invoicing** - `/components/BillingInvoicing.tsx`
4. **Blood Bank** - `/components/BloodBank.tsx`
5. **Operation Theater** - `/components/OperationTheater.tsx`
6. **Ambulance Services** - `/components/AmbulanceServices.tsx`

### Priority 2 - Enhance Existing Modules

7. **Patient Management** - Add Edit & Delete to card view
8. **Doctor Management** - Enhance Edit & Delete
9. **Laboratory Management** - Add Delete confirmation
10. **Stock Management** - Add Delete confirmation
11. **Bed Management** - Add Edit & Delete
12. **Appointments** - Add Edit & Delete
13. **Consultant Fees** - Add Delete confirmation
14. **Doctor Salary** - Add Delete confirmation
15. **Campaigns** - Add Edit & Delete

---

## Quick Checklist for Each Module

- [ ] Import `DeleteConfirmDialog` component
- [ ] Add `showEditModal`, `showDeleteDialog` states
- [ ] Add `selectedItem`, `itemToDelete` states
- [ ] Create `handleEdit()` function
- [ ] Create `handleDeleteClick()` and `handleDeleteConfirm()` functions
- [ ] Add Edit button in actions column/card
- [ ] Add Delete button in actions column/card
- [ ] Create Edit modal with pre-filled form
- [ ] Add DeleteConfirmDialog component at end
- [ ] Test all CRUD operations
- [ ] Verify search works with multiple fields
- [ ] Verify filters work correctly

---

## Color Schemes by Module

| Module | Gradient Colors |
|--------|----------------|
| Patient Management | `from-purple-500 to-pink-500` |
| Radiology | `from-cyan-500 to-blue-500` |
| Pharmacy | `from-green-500 to-emerald-500` |
| Blood Bank | `from-red-500 to-pink-500` |
| Operation Theater | `from-indigo-500 to-purple-500` |
| Ambulance | `from-amber-500 to-orange-500` |
| Laboratory | `from-orange-500 to-red-500` |
| Stock | `from-violet-500 to-purple-500` |
| Billing | `from-blue-500 to-cyan-500` |
| Beds | `from-purple-500 to-pink-500` |

---

## Notes

- Always use `AnimatePresence` for modals
- Use `motion.div` for all modal containers
- Add `z-50` or `z-[60]` for delete dialog (higher than edit/add modals)
- Use `backdrop-blur-sm` for modal overlays
- Follow gradient color schemes for consistency
- Add proper accessibility (aria-labels, titles)
- Use proper form validation in production
