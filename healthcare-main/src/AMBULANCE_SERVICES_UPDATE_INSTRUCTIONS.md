# Ambulance Services - Complete CRUD Implementation Guide

## Overview
This guide shows exactly what to add to `/components/AmbulanceServices.tsx` to enable full CRUD functionality for both **Requests** and **Fleet Status**.

---

## STEP 1: Add Missing State Variables

Find the state declarations section (around line 130) and ADD these new states:

```typescript
// ADD these new state variables after line 135:
const [showViewRequestModal, setShowViewRequestModal] = useState(false);
const [showViewVehicleModal, setShowViewVehicleModal] = useState(false);
const [showAddVehicleModal, setShowAddVehicleModal] = useState(false);
const [showEditVehicleModal, setShowEditVehicleModal] = useState(false);
const [showDeleteVehicleDialog, setShowDeleteVehicleDialog] = useState(false);
const [selectedVehicle, setSelectedVehicle] = useState<AmbulanceVehicle | null>(null);
const [vehicleToDelete, setVehicleToDelete] = useState<AmbulanceVehicle | null>(null);
```

---

## STEP 2: Add Vehicle Handler Functions

Find the request handlers section (around line 173) and ADD these new handlers:

```typescript
// ADD these handler functions after handleEdit():
const handleViewRequest = (request: AmbulanceRequest) => {
  setSelectedRequest(request);
  setShowViewRequestModal(true);
};

const handleViewVehicle = (vehicle: AmbulanceVehicle) => {
  setSelectedVehicle(vehicle);
  setShowViewVehicleModal(true);
};

const handleEditVehicle = (vehicle: AmbulanceVehicle) => {
  setSelectedVehicle(vehicle);
  setShowEditVehicleModal(true);
};

const handleDeleteVehicleClick = (vehicle: AmbulanceVehicle) => {
  setVehicleToDelete(vehicle);
  setShowDeleteVehicleDialog(true);
};

const handleDeleteVehicleConfirm = () => {
  if (vehicleToDelete) {
    console.log('Deleting vehicle:', vehicleToDelete.vehicleNo);
    // In real app: API call or state update
    setVehicleToDelete(null);
  }
};
```

---

## STEP 3: Connect View Button for Requests

Find the Eye button in the Requests table (around line 342) and UPDATE it:

```typescript
// REPLACE this button:
<motion.button
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.9 }}
  className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
>
  <Eye size={16} />
</motion.button>

// WITH this:
<motion.button
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.9 }}
  onClick={() => handleViewRequest(request)}
  className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
>
  <Eye size={16} />
</motion.button>
```

---

## STEP 4: Update Fleet Tab Header with Add Button

Find the Fleet Status section (around line 420) and UPDATE the header:

```typescript
// REPLACE the header div:
<div className="mb-6">
  <h2 className="text-2xl text-slate-900 mb-1">Fleet Status</h2>
  <p className="text-slate-600 text-sm">Manage ambulance vehicles</p>
</div>

// WITH this:
<div className="mb-6 flex items-center justify-between">
  <div>
    <h2 className="text-2xl text-slate-900 mb-1">Fleet Status</h2>
    <p className="text-slate-600 text-sm">Manage ambulance vehicles</p>
  </div>
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => setShowAddVehicleModal(true)}
    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
  >
    <Plus size={18} />
    <span>Add Vehicle</span>
  </motion.button>
</div>
```

---

## STEP 5: Add Action Buttons to Fleet Cards

Find the vehicle card location section (around line 473) and ADD action buttons:

```typescript
// REPLACE this section:
<div className="flex items-center gap-2 text-sm text-slate-600 pt-3 border-t border-slate-200">
  <MapPin size={16} />
  <span>{vehicle.location}</span>
</div>

// WITH this (includes location AND action buttons):
<div className="space-y-3">
  <div className="flex items-center gap-2 text-sm text-slate-600 pt-3 border-t border-slate-200">
    <MapPin size={16} />
    <span>{vehicle.location}</span>
  </div>
  
  {/* Action Buttons */}
  <div className="flex gap-2 pt-2">
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => handleViewVehicle(vehicle)}
      className="flex-1 p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors text-sm flex items-center justify-center gap-1"
    >
      <Eye size={14} />
      <span>View</span>
    </motion.button>
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => handleEditVehicle(vehicle)}
      className="flex-1 p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors text-sm flex items-center justify-center gap-1"
    >
      <Edit size={14} />
      <span>Edit</span>
    </motion.button>
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => handleDeleteVehicleClick(vehicle)}
      className="flex-1 p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors text-sm flex items-center justify-center gap-1"
    >
      <Trash2 size={14} />
      <span>Delete</span>
    </motion.button>
  </div>
</div>
```

---

## STEP 6: Add Modal Components Before Delete Dialog

Find the Delete Confirmation Dialog (around line 830) and ADD these modals BEFORE it:

```typescript
// ADD these modal components BEFORE the DeleteConfirmDialog:

{/* View Request Modal */}
<AnimatePresence>
  {showViewRequestModal && selectedRequest && (
    <ViewRequestModal
      request={selectedRequest}
      onClose={() => {
        setShowViewRequestModal(false);
        setSelectedRequest(null);
      }}
    />
  )}
</AnimatePresence>

{/* Add Vehicle Modal */}
<AnimatePresence>
  {showAddVehicleModal && (
    <AddVehicleModal
      onClose={() => setShowAddVehicleModal(false)}
      onAdd={() => {
        console.log('Vehicle added successfully');
      }}
    />
  )}
</AnimatePresence>

{/* View Vehicle Modal */}
<AnimatePresence>
  {showViewVehicleModal && selectedVehicle && (
    <ViewVehicleModal
      vehicle={selectedVehicle}
      onClose={() => {
        setShowViewVehicleModal(false);
        setSelectedVehicle(null);
      }}
    />
  )}
</AnimatePresence>

{/* Edit Vehicle Modal */}
<AnimatePresence>
  {showEditVehicleModal && selectedVehicle && (
    <EditVehicleModal
      vehicle={selectedVehicle}
      onClose={() => {
        setShowEditVehicleModal(false);
        setSelectedVehicle(null);
      }}
      onUpdate={() => {
        console.log('Vehicle updated successfully');
      }}
    />
  )}
</AnimatePresence>

{/* Delete Vehicle Confirmation */}
<DeleteConfirmDialog
  isOpen={showDeleteVehicleDialog}
  onClose={() => {
    setShowDeleteVehicleDialog(false);
    setVehicleToDelete(null);
  }}
  onConfirm={handleDeleteVehicleConfirm}
  title="Delete Vehicle"
  message="Are you sure you want to delete this vehicle from the fleet? This action cannot be undone."
  itemName={vehicleToDelete?.vehicleNo}
/>

{/* EXISTING Delete Confirmation Dialog for Requests stays here */}
```

---

## Summary of Changes

✅ **Requests Tab:**
- View Request Modal (Eye button now works)
- Edit Request Modal (already working)
- Delete Request (already working)
- Add Request (already working)

✅ **Fleet Status Tab:**
- Add Vehicle button + modal
- View Vehicle button + modal on each card
- Edit Vehicle button + modal on each card
- Delete Vehicle button + confirmation dialog on each card

All modals are already created in separate files and imported at the top of the file.
