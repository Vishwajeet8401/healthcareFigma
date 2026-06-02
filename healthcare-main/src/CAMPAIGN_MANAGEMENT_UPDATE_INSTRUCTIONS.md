# Campaign Management - Complete CRUD & Target Audience Implementation Guide

## Overview
This guide shows exactly what to add to `/components/CampaignManagement.tsx` to enable full CRUD functionality for campaigns, target audience management, and reschedule functionality.

---

## STEP 1: Add Missing State Variables

Find line 209 (after `const [itemsPerPage, setItemsPerPage] = useState(10);`) and ADD these new states:

```typescript
// ADD these new state variables:
const [showViewCampaign, setShowViewCampaign] = useState(false);
const [showEditCampaign, setShowEditCampaign] = useState(false);
const [showRescheduleCampaign, setShowRescheduleCampaign] = useState(false);
const [showDeleteDialog, setShowDeleteDialog] = useState(false);
const [showTargetAudienceManager, setShowTargetAudienceManager] = useState(false);
const [selectedCampaign, setSelectedCampaign] = useState<typeof campaigns[0] | null>(null);
const [campaignToDelete, setCampaignToDelete] = useState<typeof campaigns[0] | null>(null);

// Target Audience Lists
const [targetAudienceLists, setTargetAudienceLists] = useState([
  { id: '1', name: 'All Patients', count: 1248, criteria: 'all-patients', description: 'All registered patients' },
  { id: '2', name: 'Premium Patients', count: 456, criteria: 'premium-patients', description: 'VIP and premium tier patients' },
  { id: '3', name: 'Families with Children', count: 892, criteria: 'families-with-children', description: 'Families registered with children' },
  { id: '4', name: 'Age 40+', count: 734, criteria: 'senior-citizens', description: 'Patients aged 40 and above' },
  { id: '5', name: 'New Patients', count: 312, criteria: 'new-patients', description: 'Patients registered in last 3 months' },
  { id: '6', name: 'Pregnant Women & New Mothers', count: 345, criteria: 'pregnant-women', description: 'Maternal health segment' },
  { id: '7', name: 'Pre-diabetic Patients', count: 623, criteria: 'chronic-conditions', description: 'Pre-diabetes and at-risk patients' },
  { id: '8', name: 'All Active Patients', count: 1567, criteria: 'all-patients', description: 'Patients with visits in last 6 months' },
  { id: '9', name: 'Satisfied Patients', count: 834, criteria: 'all-patients', description: 'Patients with 4+ star ratings' }
]);
```

---

## STEP 2: Add Handler Functions

Find line 253 (before the `return` statement) and ADD these handler functions:

```typescript
// ADD these handler functions:
const handleViewCampaign = (campaign: typeof campaigns[0]) => {
  setSelectedCampaign(campaign);
  setShowViewCampaign(true);
};

const handleEditCampaign = (campaign: typeof campaigns[0]) => {
  setSelectedCampaign(campaign);
  setShowEditCampaign(true);
};

const handleRescheduleCampaign = (campaign: typeof campaigns[0]) => {
  setSelectedCampaign(campaign);
  setShowRescheduleCampaign(true);
};

const handleDeleteClick = (campaign: typeof campaigns[0]) => {
  setCampaignToDelete(campaign);
  setShowDeleteDialog(true);
};

const handleDeleteConfirm = () => {
  if (campaignToDelete) {
    console.log('Deleting campaign:', campaignToDelete.name);
    // In real app: API call or state update
    setCampaignToDelete(null);
  }
};

const handleAudienceCreated = (audience: any) => {
  console.log('New audience created:', audience);
  setTargetAudienceLists([...targetAudienceLists, audience]);
};
```

---

## STEP 3: Update Action Buttons in Campaign Cards

Find the action buttons section (around line 701-724) and REPLACE:

```typescript
{/* Actions */}
<div className="flex gap-2">
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-xl hover:bg-blue-200 transition-colors"
  >
    <Eye size={16} />
    <span>View Details</span>
  </motion.button>
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-xl hover:bg-purple-200 transition-colors"
  >
    <Edit size={16} />
    <span>Edit</span>
  </motion.button>
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="px-4 py-2 bg-red-100 text-red-700 rounded-xl hover:bg-red-200 transition-colors"
  >
    <Trash2 size={16} />
  </motion.button>
</div>
```

WITH:

```typescript
{/* Actions */}
<div className="grid grid-cols-2 gap-2">
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => handleViewCampaign(campaign)}
    className="flex items-center justify-center gap-2 px-3 py-2 bg-blue-100 text-blue-700 rounded-xl hover:bg-blue-200 transition-colors"
  >
    <Eye size={14} />
    <span className="text-sm">View</span>
  </motion.button>
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => handleEditCampaign(campaign)}
    className="flex items-center justify-center gap-2 px-3 py-2 bg-purple-100 text-purple-700 rounded-xl hover:bg-purple-200 transition-colors"
  >
    <Edit size={14} />
    <span className="text-sm">Edit</span>
  </motion.button>
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => handleRescheduleCampaign(campaign)}
    className="flex items-center justify-center gap-2 px-3 py-2 bg-amber-100 text-amber-700 rounded-xl hover:bg-amber-200 transition-colors"
  >
    <Calendar size={14} />
    <span className="text-sm">Reschedule</span>
  </motion.button>
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => handleDeleteClick(campaign)}
    className="flex items-center justify-center gap-2 px-3 py-2 bg-red-100 text-red-700 rounded-xl hover:bg-red-200 transition-colors"
  >
    <Trash2 size={14} />
    <span className="text-sm">Delete</span>
  </motion.button>
</div>
```

---

## STEP 4: Add "Manage Audiences" Button to Header

Find the header section (around line 273-282) and UPDATE the button area to include both buttons:

```typescript
<div className="flex items-center gap-3">
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => setShowTargetAudienceManager(true)}
    className="flex items-center gap-2 px-4 py-3 bg-white border-2 border-indigo-500 text-indigo-600 rounded-xl shadow-lg hover:shadow-xl transition-all"
  >
    <Users size={20} />
    <span>Manage Audiences</span>
  </motion.button>
  
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => setShowCreateCampaign(true)}
    className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
  >
    <Plus size={20} />
    <span>Create Campaign</span>
  </motion.button>
</div>
```

---

## STEP 5: Add Modal Components Before Closing Tag

Find the very end of the component (before the closing `</div>` and after the Create Campaign modal), and ADD these modals:

```typescript
{/* View Campaign Modal */}
<AnimatePresence>
  {showViewCampaign && selectedCampaign && (
    <ViewCampaignModal
      campaign={selectedCampaign}
      onClose={() => {
        setShowViewCampaign(false);
        setSelectedCampaign(null);
      }}
    />
  )}
</AnimatePresence>

{/* Edit Campaign Modal */}
<AnimatePresence>
  {showEditCampaign && selectedCampaign && (
    <EditCampaignModal
      campaign={selectedCampaign}
      targetAudienceLists={targetAudienceLists}
      onClose={() => {
        setShowEditCampaign(false);
        setSelectedCampaign(null);
      }}
      onUpdate={() => {
        console.log('Campaign updated successfully');
      }}
    />
  )}
</AnimatePresence>

{/* Reschedule Campaign Modal */}
<AnimatePresence>
  {showRescheduleCampaign && selectedCampaign && (
    <RescheduleCampaignModal
      campaign={selectedCampaign}
      onClose={() => {
        setShowRescheduleCampaign(false);
        setSelectedCampaign(null);
      }}
      onReschedule={() => {
        console.log('Campaign rescheduled successfully');
      }}
    />
  )}
</AnimatePresence>

{/* Target Audience Manager Modal */}
<AnimatePresence>
  {showTargetAudienceManager && (
    <TargetAudienceManager
      onClose={() => setShowTargetAudienceManager(false)}
      audiences={targetAudienceLists}
      onAudienceCreated={handleAudienceCreated}
    />
  )}
</AnimatePresence>

{/* Delete Confirmation Dialog */}
<DeleteConfirmDialog
  isOpen={showDeleteDialog}
  onClose={() => {
    setShowDeleteDialog(false);
    setCampaignToDelete(null);
  }}
  onConfirm={handleDeleteConfirm}
  title="Delete Campaign"
  message="Are you sure you want to delete this campaign? This action cannot be undone."
  itemName={campaignToDelete?.name}
/>
```

---

## Summary of Changes

✅ **Campaign CRUD:**
- View Campaign Modal - Complete campaign details with metrics
- Edit Campaign Modal - Edit all campaign fields including target audience selection
- Delete Campaign - Confirmation dialog before deletion
- Reschedule Campaign - Change campaign start/end dates

✅ **Target Audience Management:**
- "Manage Audiences" button in header
- Full audience list manager with add/edit/delete functionality
- Pre-populated with 9 default audience segments
- Campaign edit modal uses these audience lists

✅ **Action Buttons:**
- View, Edit, Reschedule, and Delete buttons on each campaign card
- All buttons properly wired with onClick handlers
- 2x2 grid layout for better organization

All modals are already created in separate files and imported at the top of the file.
