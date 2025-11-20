# Selal Mobile Application - Design Guidelines

## Architecture Decisions

### Authentication
**Auth Required** - The app explicitly requires user accounts, household management, and data synchronization.

**Implementation:**
- Primary: Phone number authentication with OTP verification (Firebase Auth)
- Secondary: Google Sign-In and Apple Sign-In for iOS
- Persistent login required per BRD specifications
- Login screen includes:
  - Phone number input with country code selector
  - OTP verification screen
  - Language selection during initial setup (7 languages: Arabic, English, Hindi, Sinhala, Swahili, Amharic, Filipino)
  - Privacy policy and terms of service links
- Account screen includes:
  - User profile with display name and avatar
  - Household settings (view Home ID, manage invitations)
  - Language preferences
  - Log out with confirmation
  - Delete account (nested: Settings > Account > Delete Account, double confirmation)

### Navigation
**Tab Navigation** - The app has 4 distinct feature areas with a core "Create List" action.

**Structure:**
- 4 tabs total with floating action button for "Create List"
- **Tab 1 - Home:** View active lists, household overview, quick actions
- **Tab 2 - Browse:** Search and explore comprehensive material catalog
- **Tab 3 - Archive:** View completed/historical shopping lists
- **Tab 4 - Settings:** Account management, household settings, app preferences

**Floating Action Button (FAB):**
- Position: Bottom-right corner, above tab bar
- Action: Opens "Create New List" screen
- Shadow: width: 0, height: 2, opacity: 0.10, radius: 2

### Screen Specifications

#### 1. **Home Screen** (Tab 1)
- **Purpose:** Dashboard showing active lists, pending notifications, household status
- **Layout:**
  - Header: Transparent with household name centered, bell icon (notifications) on right
  - Main content: Scrollable list view
  - Safe area: top = headerHeight + Spacing.xl, bottom = tabBarHeight + Spacing.xl
- **Components:** 
  - Household info card (members count, active lists)
  - Active lists (cards with status badges)
  - Quick invite section if user is Main User

#### 2. **Browse Materials Screen** (Tab 2)
- **Purpose:** Search and explore comprehensive material catalog
- **Layout:**
  - Header: Transparent with search bar, filter icon on right
  - Main content: Grid or list view with category sections
  - Safe area: top = headerHeight + Spacing.xl, bottom = tabBarHeight + Spacing.xl
- **Components:**
  - Search bar with auto-complete (Fuzzy Search support)
  - Category chips for quick filtering
  - Material cards with image, name in user's language, favorite icon

#### 3. **Create/Edit List Screen** (Modal)
- **Purpose:** Build shopping list by adding materials with quantities and notes
- **Layout:**
  - Header: Standard navigation with "Cancel" (left), "List Name" (center), "Send" (right)
  - Main content: Scrollable form
  - Safe area: top = Spacing.xl, bottom = insets.bottom + Spacing.xl
- **Components:**
  - List name input field
  - Selected materials list (editable items with quantity, unit, notes)
  - Add materials button (opens Browse modal)
  - Recipient selector (sub-users checkboxes)
  - Form buttons in header

#### 4. **Material Detail Modal**
- **Purpose:** Add material to list with customization
- **Layout:**
  - Header: Standard with "Cancel" (left), material name (center), "Add" (right)
  - Main content: Scrollable form
  - Safe area: top = Spacing.xl, bottom = insets.bottom + Spacing.xl
- **Components:**
  - Material image (large, centered)
  - Quantity stepper
  - Unit selector (segmented control or picker)
  - Custom notes text field with translation indicator
  - Add to favorites toggle

#### 5. **List Detail Screen**
- **Purpose:** View shopping list details for execution or review
- **Layout:**
  - Header: Standard with back button (left), list name (center), share icon (right)
  - Main content: Scrollable list
  - Safe area: top = Spacing.xl, bottom = insets.bottom + Spacing.xl
- **Components:**
  - Status badge (New/In Progress/Purchased)
  - Material items with translated names and custom notes
  - Status update button (for buyers)
  - Date stamps (created, last updated)

#### 6. **Archive Screen** (Tab 3)
- **Purpose:** View historical shopping lists
- **Layout:**
  - Header: Transparent with "Archive" title, search icon (right)
  - Main content: Scrollable list grouped by date
  - Safe area: top = headerHeight + Spacing.xl, bottom = tabBarHeight + Spacing.xl
- **Components:**
  - Date section headers
  - List cards with completion date and summary

#### 7. **Settings Screen** (Tab 4)
- **Purpose:** Manage account, household, and app preferences
- **Layout:**
  - Header: Transparent with "Settings" title
  - Main content: Scrollable grouped list
  - Safe area: top = headerHeight + Spacing.xl, bottom = tabBarHeight + Spacing.xl
- **Components:**
  - Profile section (avatar, name)
  - Household settings (invite code, member management for Main User)
  - Language preferences
  - Notifications toggle
  - Account actions (log out, delete account)

#### 8. **Invitation Flow Screens**
- **Generate Invite (Main User):** QR code display, share code button
- **Join Household (Sub-user):** Enter code input, scan QR button

## Design System

### Color Palette
**Primary:** Teal (#2DD4BF) - Represents communication and clarity
**Secondary:** Deep Purple (#7C3AED) - Trust and household connection
**Accent:** Amber (#F59E0B) - Highlights and status indicators
**Success:** Green (#10B981) - Completed/purchased lists
**Warning:** Orange (#F97316) - In-progress status
**Error:** Red (#EF4444) - Validation and alerts
**Neutral Gray Scale:** 
- Gray 50 (#F9FAFB) - Backgrounds
- Gray 900 (#111827) - Primary text
- Gray 600 (#4B5563) - Secondary text

### Typography
**Primary Font:** System default (San Francisco for iOS, Roboto for Android)
**Hierarchy:**
- Heading 1: 28px, Bold
- Heading 2: 22px, Semibold
- Heading 3: 18px, Semibold
- Body: 16px, Regular
- Caption: 14px, Regular
- Small: 12px, Regular

**RTL Support:** Full support for Arabic with automatic text alignment and layout mirroring.

### Visual Design
- **Icons:** Feather icons from @expo/vector-icons for consistency
- **Material Cards:** Rounded corners (12px), white background, subtle elevation (shadow offset: 0/1, opacity: 0.05, radius: 3)
- **Status Badges:** Pill-shaped, 6px border radius, colored background matching status
- **Input Fields:** 8px border radius, 1px border, focused state with primary color border
- **Buttons:** 
  - Primary: Filled with primary color, white text, 8px radius
  - Secondary: Outlined with gray border, gray text
  - Text: No background, colored text
  - All have pressed state with 0.7 opacity
- **Tab Bar:** Clean design with icons and labels, active tab uses primary color
- **FAB:** Circular, primary color background, white icon, shadow as specified above

### Critical Assets
1. **Category Icons:** Generate 8-10 custom icons for material categories (Vegetables, Fruits, Dairy, Meat, Grains, Beverages, Household, Personal Care) - minimalist, single-color style
2. **Material Placeholder Images:** Generate 20-30 common grocery item images for the comprehensive list (tomato, milk, bread, rice, etc.) - clean, photographic style with white background
3. **Empty State Illustrations:** 3 custom illustrations:
   - Empty list state (shopping bag with checkmarks)
   - Empty archive (calendar with checkmark)
   - No household members (people connecting icon)
4. **Onboarding Graphics:** 3 slides illustrating key features (create lists, translate, share)

### Interaction Design
- **Pull-to-refresh:** On Home, Archive screens
- **Swipe actions:** On list items for quick delete/edit
- **Long press:** On material cards to preview details
- **Loading states:** Skeleton screens for list loading, spinner for translations
- **Haptic feedback:** On FAB press, status updates, successful actions
- **Smooth transitions:** 300ms ease-in-out for screen navigation, 200ms for micro-interactions

### Accessibility
- **Minimum touch target:** 44x44 points per Apple HIG
- **Color contrast:** WCAG AA compliant (4.5:1 for normal text)
- **VoiceOver/TalkBack:** All interactive elements labeled
- **Dynamic type:** Support iOS Dynamic Type and Android font scaling
- **Translation indicators:** Visual badge on fields with active translation
- **Offline support:** Clear indicators when features require connectivity