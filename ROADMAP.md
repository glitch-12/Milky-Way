# Milestone — Student Progress Tracker

## Technical Roadmap & Developer Reference

> **Version:** 1.0.0-alpha  
> **Last Updated:** 2026-04-17  
> **Platform:** React Native CLI (Android + iOS)  
> **Target Audience:** Students aged 13–25

---

## Table of Contents

1. [Vision Statement](#1-vision-statement)
2. [Development Phases Overview](#2-development-phases-overview)
3. [Phase 1 — Foundation (Weeks 1–2)](#3-phase-1--foundation-weeks-12)
4. [Phase 2 — Core Features (Weeks 3–4)](#4-phase-2--core-features-weeks-34)
5. [Phase 3 — Hero Feature: Destination Unlock (Weeks 5–6)](#5-phase-3--hero-feature-destination-unlock-weeks-56)
6. [Phase 4 — Gamification (Weeks 7–8)](#6-phase-4--gamification-weeks-78)
7. [Phase 5 — Analytics (Week 9)](#7-phase-5--analytics-week-9)
8. [Phase 6 — Polish & Release (Week 10)](#8-phase-6--polish--release-week-10)
9. [Tech Stack Decisions & Justification](#9-tech-stack-decisions--justification)
10. [Data Models](#10-data-models)
11. [XP & Leveling System](#11-xp--leveling-system)
12. [Gamification Mechanics](#12-gamification-mechanics)
13. [Destination Library](#13-destination-library)
14. [Badge System](#14-badge-system)
15. [API Architecture](#15-api-architecture)
16. [Testing Strategy](#16-testing-strategy)
17. [App Store Submission Checklist](#17-app-store-submission-checklist)

---

## 1. Vision Statement

**Milestone** transforms the way students pursue their goals by turning academic and personal progress into a visually rewarding journey. Instead of abstract to-do lists, students set meaningful goals broken into milestones — and each milestone completed progressively reveals a stunning destination image (the Eiffel Tower, a Space Station, an Ancient Pyramid) like a mosaic unlocking piece by piece.

The core belief: **progress should feel like discovery**. When a student completes a milestone, they do not just check a box — they uncover a fragment of a world they are building toward. Full goal completion unlocks the entire destination, triggers a confetti celebration, and awards XP, badges, and a permanent trophy in their collection.

**Design Principles:**

- **Intrinsic motivation first** — rewards reinforce effort, not replace it
- **Offline-first** — SQLite ensures the app works without internet; Firebase syncs when available
- **Minimal friction** — goal creation in under 60 seconds, milestone logging in under 10 seconds
- **Honest progress** — no fake streaks, no inflated XP; every number earned is real
- **Accessible by default** — WCAG AA contrast ratios, dynamic font sizes, screen reader support

---

## 2. Development Phases Overview

| Phase | Focus            | Weeks | Key Deliverable                               |
| ----- | ---------------- | ----- | --------------------------------------------- |
| 1     | Foundation       | 1–2   | Project scaffold, navigation, auth, DB schema |
| 2     | Core Features    | 3–4   | Goal/milestone CRUD, dashboard, calendar      |
| 3     | Hero Feature     | 5–6   | Destination image mosaic unlock system        |
| 4     | Gamification     | 7–8   | XP engine, levels, badges, streaks, confetti  |
| 5     | Analytics        | 9     | Charts, heatmaps, progress reports            |
| 6     | Polish & Release | 10    | Performance, accessibility, store submission  |

**Total Duration:** 10 weeks  
**Team Size Assumption:** 1–3 developers  
**Release Target:** Both Google Play Store and Apple App Store simultaneously

---

## 3. Phase 1 — Foundation (Weeks 1–2)

### Goals

Establish a production-grade project scaffold with navigation, authentication, local database, and global state management. No feature work begins until this foundation is solid.

---

### Week 1 — Project Scaffold & Infrastructure

#### Day 1–2: Project Initialization

- [ ] Initialize React Native CLI project: `npx react-native init Milestone --template react-native-template-typescript`
- [ ] Configure absolute imports via `babel-plugin-module-resolver`
- [ ] Set up ESLint + Prettier with project-specific rules
- [ ] Configure Husky pre-commit hooks (lint + type-check)
- [ ] Set up path aliases: `@screens`, `@components`, `@store`, `@services`, `@utils`, `@assets`, `@types`
- [ ] Initialize Git repository with `.gitignore` for RN projects
- [ ] Create environment configuration: `.env.development`, `.env.production` via `react-native-config`

#### Day 3–4: Navigation Architecture

- [ ] Install React Navigation v6: `@react-navigation/native`, `@react-navigation/stack`, `@react-navigation/bottom-tabs`
- [ ] Install peer dependencies: `react-native-screens`, `react-native-safe-area-context`
- [ ] Define navigation type definitions in `src/types/navigation.ts`
- [ ] Implement `RootNavigator` (Stack): Auth stack vs. App stack conditional rendering
- [ ] Implement `AuthNavigator` (Stack): Splash → Onboarding → Login → Register
- [ ] Implement `AppNavigator` (Bottom Tabs): Dashboard, Goals, Destinations, Analytics, Profile
- [ ] Implement `GoalNavigator` (Stack): GoalList → GoalDetail → MilestoneDetail
- [ ] Wire deep linking configuration for push notification navigation

#### Day 5: State Management Setup

- [ ] Install Zustand: `zustand`
- [ ] Create store slices: `useAuthStore`, `useGoalStore`, `useDestinationStore`, `useGamificationStore`, `useUIStore`
- [ ] Implement Zustand persist middleware with AsyncStorage adapter
- [ ] Define store interfaces and initial state shapes
- [ ] Create store barrel export at `src/store/index.ts`

---

### Week 2 — Authentication & Database

#### Day 6–7: SQLite Database Layer

- [ ] Install `react-native-sqlite-storage` and link natively
- [ ] Create `src/services/database/DatabaseService.ts` — singleton connection manager
- [ ] Write migration system: `src/services/database/migrations/`
  - `001_initial_schema.sql` — users, goals, milestones, destinations, badges tables
  - `002_xp_events.sql` — xp_events audit table
  - `003_streak_tracking.sql` — daily_check_ins table
- [ ] Implement `UserRepository`, `GoalRepository`, `MilestoneRepository`, `DestinationRepository`, `BadgeRepository`
- [ ] Write repository unit tests with in-memory SQLite

**Database Schema (SQLite):**

```sql
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  avatar TEXT,
  xp INTEGER DEFAULT 0,
  level TEXT DEFAULT 'Beginner',
  streak INTEGER DEFAULT 0,
  last_active_date TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE goals (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  destination_id TEXT NOT NULL,
  start_date TEXT NOT NULL,
  end_date TEXT,
  difficulty TEXT DEFAULT 'medium',
  status TEXT DEFAULT 'active',
  created_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE milestones (
  id TEXT PRIMARY KEY,
  goal_id TEXT NOT NULL,
  title TEXT NOT NULL,
  due_date TEXT,
  completed INTEGER DEFAULT 0,
  completed_at TEXT,
  xp_reward INTEGER DEFAULT 50,
  unlocks_section INTEGER NOT NULL,
  created_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (goal_id) REFERENCES goals(id)
);

CREATE TABLE destinations (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  image_url TEXT NOT NULL,
  total_sections INTEGER NOT NULL,
  unlocked_sections INTEGER DEFAULT 0,
  fully_unlocked INTEGER DEFAULT 0
);

CREATE TABLE badges (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT NOT NULL,
  earned_at TEXT,
  is_earned INTEGER DEFAULT 0,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE xp_events (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  event_type TEXT NOT NULL,
  xp_amount INTEGER NOT NULL,
  reference_id TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE daily_check_ins (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  check_in_date TEXT NOT NULL,
  xp_awarded INTEGER DEFAULT 5,
  UNIQUE(user_id, check_in_date)
);
```

#### Day 8–9: Firebase Authentication

- [ ] Install `@react-native-firebase/app`, `@react-native-firebase/auth`, `@react-native-firebase/firestore`
- [ ] Configure `google-services.json` (Android) and `GoogleService-Info.plist` (iOS)
- [ ] Implement `AuthService.ts`:
  - `signUpWithEmail(email, password, name)`
  - `signInWithEmail(email, password)`
  - `signInWithGoogle()` — via `@react-native-google-signin/google-signin`
  - `signOut()`
  - `resetPassword(email)`
  - `onAuthStateChanged(callback)`
- [ ] Implement auth screens: `SplashScreen`, `OnboardingScreen` (3-slide carousel), `LoginScreen`, `RegisterScreen`
- [ ] Handle auth errors with user-friendly messages
- [ ] Implement token refresh and session persistence

#### Day 10: Sync Architecture

- [ ] Design offline-first sync strategy: SQLite as source of truth, Firestore as backup
- [ ] Implement `SyncService.ts` — queues local changes, pushes to Firestore on connectivity
- [ ] Use `@react-native-community/netinfo` for connectivity detection
- [ ] Implement conflict resolution: last-write-wins with server timestamp authority
- [ ] Create sync status indicator component for UI

---

## 4. Phase 2 — Core Features (Weeks 3–4)

### Goals

Build the primary user-facing features: goal creation, milestone management, dashboard, and calendar view. This is the functional backbone of the app.

---

### Week 3 — Goal & Milestone Management

#### Day 11–12: Goal Creation Flow

- [ ] `GoalCreationScreen` — multi-step form (3 steps):
  - Step 1: Title, category (Academic, Personal, Health, Creative, Career), difficulty
  - Step 2: Destination selection (visual card picker with preview)
  - Step 3: Milestone definition (add up to 8 milestones with titles and due dates)
- [ ] Implement form validation with `react-hook-form` + `zod` schema validation
- [ ] Auto-assign `unlocksSection` index to each milestone sequentially
- [ ] Persist goal + milestones atomically to SQLite in a single transaction
- [ ] Trigger Firestore sync after successful local save

#### Day 13: Goal List & Detail Screens

- [ ] `GoalListScreen` — filterable by status (active, completed, archived), category
- [ ] `GoalDetailScreen`:
  - Progress bar (completed milestones / total milestones)
  - Destination image preview with blur overlay on locked sections
  - Milestone list with completion toggles
  - Goal metadata (start date, end date, difficulty badge, category chip)
  - Edit and archive actions
- [ ] Implement swipe-to-complete gesture on milestone list items via Reanimated 3
- [ ] Optimistic UI updates — mark complete locally, sync in background

#### Day 14–15: Milestone Completion Flow

- [ ] `MilestoneDetailScreen` — full milestone view with notes field
- [ ] Completion confirmation bottom sheet (React Navigation bottom sheet)
- [ ] On completion:
  1. Update SQLite milestone record (`completed = 1`, `completed_at = now()`)
  2. Dispatch XP event (+50 XP)
  3. Unlock destination section (increment `unlocked_sections`)
  4. Check if goal is fully complete → dispatch goal completion XP (+200)
  5. Check badge eligibility
  6. Trigger section reveal animation (Phase 3)
  7. Sync to Firestore

---

### Week 4 — Dashboard & Calendar

#### Day 16–17: Dashboard Screen

- [ ] `DashboardScreen` layout:
  - Header: greeting, current streak flame, XP bar with level label
  - Active goals summary cards (horizontal scroll)
  - Today's due milestones list
  - Recent XP activity feed
  - Quick-add FAB (Floating Action Button)
- [ ] Implement XP progress bar animation with Reanimated 3 `useSharedValue` + `withSpring`
- [ ] Streak flame animation using Lottie (`streak_flame.json`)
- [ ] Pull-to-refresh with haptic feedback via `react-native-haptic-feedback`

#### Day 18–19: Calendar Screen

- [ ] Install `react-native-calendars`
- [ ] `CalendarScreen`:
  - Monthly calendar with milestone due date markers (color-coded by category)
  - Day selection shows milestones due on that day
  - Completed milestones shown with checkmark overlay on calendar dot
  - Swipe between months with smooth transition
- [ ] Implement `CalendarService.ts` — maps milestone due dates to calendar mark objects
- [ ] Add "Today" quick-jump button

#### Day 20: Notifications Setup

- [ ] Install `react-native-push-notification` + `@react-native-community/push-notification-ios`
- [ ] Implement `NotificationService.ts`:
  - `scheduleMilestoneReminder(milestone)` — 24h before due date
  - `scheduleStreakReminder()` — daily at 8 PM if no check-in
  - `sendGoalCompletionNotification(goal)` — immediate local push
  - `cancelNotification(id)`
  - `cancelAllNotificationsForGoal(goalId)`
- [ ] Request notification permissions on first launch (post-onboarding)
- [ ] Handle notification tap → deep link to relevant screen

---

## 5. Phase 3 — Hero Feature: Destination Unlock (Weeks 5–6)

### Goals

Implement the signature mosaic/puzzle reveal mechanic. This is the most technically complex and visually distinctive feature of the app. Every design and animation decision here defines the product's identity.

---

### Week 5 — Destination Image Architecture

#### Day 21–22: Image Section System Design

- [ ] Define section grid layouts per destination (stored in `src/constants/destinations.ts`):
  - Each destination has a predefined array of section clip paths (SVG polygons or rectangles)
  - Sections are ordered to create a meaningful reveal sequence (e.g., Eiffel Tower reveals base → middle → top)
- [ ] Install `react-native-svg` for SVG-based clip masking
- [ ] Install `react-native-blur` for frosted-glass locked section overlay
- [ ] Create `DestinationImageAssets` — high-resolution images bundled locally (no CDN dependency for offline use)
- [ ] Implement `DestinationSectionMap` type:

```typescript
interface SectionDefinition {
  index: number;
  clipPath: string; // SVG path data
  revealOrder: number; // visual reveal priority
  bounds: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}
```

#### Day 23–24: MosaicReveal Component

- [ ] Create `src/components/destination/MosaicReveal.tsx`:
  - Renders full destination image as base layer
  - Overlays individual section masks using `react-native-svg` `ClipPath`
  - Locked sections: blurred overlay with lock icon
  - Unlocked sections: crisp image visible through clip path
  - Accepts `unlockedSections: number[]` prop
- [ ] Implement `SectionRevealAnimation.tsx`:
  - Triggered when a new section unlocks
  - Sequence: blur dissolve → image fade-in → shimmer sweep → particle burst
  - Uses Reanimated 3 `withSequence`, `withTiming`, `withDelay`
  - Duration: ~1.2 seconds total
- [ ] Create `DestinationPreviewCard.tsx` — compact version for goal cards (shows partial reveal state)

#### Day 25: Destination Screen

- [ ] `DestinationScreen` — full-screen destination viewer:
  - Full-bleed `MosaicReveal` component
  - Section count indicator: "3 of 5 sections unlocked"
  - Milestone-to-section mapping legend
  - Share button (screenshot + watermark) via `react-native-view-shot`
  - Pinch-to-zoom on fully unlocked destinations

---

### Week 6 — Reveal Animations & Destination Library

#### Day 26–27: Full Unlock Celebration

- [ ] Install `react-native-confetti-cannon`
- [ ] `DestinationUnlockCelebration.tsx` — full-screen modal triggered on 100% unlock:
  - Confetti cannon burst (2-second duration, 200 particles)
  - Lottie trophy animation (`trophy_unlock.json`)
  - Destination name reveal with scale + fade animation
  - XP award display (+500 XP) with counter animation
  - "Add to Collection" CTA → navigates to Destinations gallery
  - Share achievement button
- [ ] Implement `useUnlockCelebration` hook — manages celebration state, prevents duplicate triggers

#### Day 28–29: Destination Library Screen

- [ ] `DestinationLibraryScreen`:
  - Grid of all 8 destinations
  - Locked destinations: grayscale with lock overlay
  - In-progress destinations: partial reveal thumbnail
  - Fully unlocked: full color with "Unlocked" badge + earned date
  - Filter tabs: All, In Progress, Unlocked
- [ ] `DestinationDetailScreen` — tappable from library:
  - Full `MosaicReveal` display
  - Goal association (which goal unlocked this)
  - Unlock timeline (which milestone unlocked which section)
  - Trophy shelf display for fully unlocked

#### Day 30: Section Reveal Polish

- [ ] Implement haptic feedback on section unlock (`HapticFeedback.trigger('impactHeavy')`)
- [ ] Add sound effect support via `react-native-sound` (optional, respects system silent mode)
- [ ] Implement `RevealQueue` — if multiple milestones complete simultaneously, queue reveals sequentially with 800ms delay between each
- [ ] Performance audit: ensure 60fps during reveal animation on mid-range Android devices
- [ ] Test on physical devices: Pixel 6 (Android), iPhone 13 (iOS)

---

## 6. Phase 4 — Gamification (Weeks 7–8)

### Goals

Implement the full XP engine, leveling system, streak tracking, badge system, and all reward mechanics. Gamification must feel earned and meaningful, not cheap.

---

### Week 7 — XP Engine & Leveling

#### Day 31–32: XP Service

- [ ] Create `src/services/XPService.ts`:

```typescript
class XPService {
  awardXP(
    userId: string,
    event: XPEventType,
    referenceId?: string,
  ): Promise<XPResult>;
  getUserXP(userId: string): Promise<number>;
  getXPHistory(userId: string, limit?: number): Promise<XPEvent[]>;
  calculateLevel(xp: number): Level;
  getXPToNextLevel(xp: number): number;
  getProgressToNextLevel(xp: number): number; // 0.0 to 1.0
}
```

- [ ] Implement XP event types enum:

```typescript
enum XPEventType {
  TASK_COMPLETE = "task_complete", // +10 XP
  MILESTONE_COMPLETE = "milestone_complete", // +50 XP
  GOAL_COMPLETE = "goal_complete", // +200 XP
  DAILY_CHECK_IN = "daily_check_in", // +5 XP
  STREAK_7_DAY = "streak_7_day", // +100 XP
  DESTINATION_UNLOCK = "destination_unlock", // +500 XP
  BADGE_EARNED = "badge_earned", // +25 XP
}
```

- [ ] Write XP audit trail to `xp_events` table (immutable log)
- [ ] Implement XP animation: floating "+50 XP" label rises and fades using Reanimated 3

#### Day 33: Level System Implementation

- [ ] Implement level thresholds and metadata:

```typescript
const LEVELS: LevelDefinition[] = [
  {
    name: "Beginner",
    minXP: 0,
    maxXP: 200,
    color: "#6B7280",
    icon: "seedling",
  },
  {
    name: "Explorer",
    minXP: 201,
    maxXP: 500,
    color: "#3B82F6",
    icon: "compass",
  },
  { name: "Achiever", minXP: 501, maxXP: 1000, color: "#8B5CF6", icon: "star" },
  {
    name: "Champion",
    minXP: 1001,
    maxXP: 2000,
    color: "#F59E0B",
    icon: "trophy",
  },
  { name: "Legend", minXP: 2001, maxXP: null, color: "#EF4444", icon: "crown" },
];
```

- [ ] `LevelUpModal.tsx` — triggered on level transition:
  - Full-screen overlay with Lottie level-up animation
  - Old level → new level transition with particle effect
  - New level perks description
  - Dismiss after 3 seconds or on tap

#### Day 34–35: Streak System

- [ ] Implement `StreakService.ts`:
  - `recordCheckIn(userId)` — idempotent, one per calendar day
  - `calculateStreak(userId)` — counts consecutive days from `daily_check_ins`
  - `isStreakAtRisk(userId)` — returns true if no check-in today and it's after 6 PM
  - `getStreakHistory(userId, days)` — returns array of check-in booleans for heatmap
- [ ] Streak freeze mechanic: users earn 1 streak freeze per 7-day streak (stored in user record)
- [ ] Streak recovery: if streak broken, show "Streak Lost" modal with option to use freeze
- [ ] Schedule daily streak reminder notification at 8 PM

---

### Week 8 — Badge System & Rewards UI

#### Day 36–37: Badge Engine

- [ ] Create `src/services/BadgeService.ts`:

```typescript
class BadgeService {
  checkAndAwardBadges(
    userId: string,
    triggerEvent: BadgeTriggerEvent,
  ): Promise<Badge[]>;
  getUserBadges(userId: string): Promise<Badge[]>;
  getUnearnedBadges(userId: string): Promise<Badge[]>;
  awardBadge(userId: string, badgeId: string): Promise<void>;
}
```

- [ ] Implement badge evaluation rules (see Badge System section for full list)
- [ ] `BadgeEarnedModal.tsx`:
  - Slide-up bottom sheet
  - Badge icon with shimmer animation
  - Badge name + description
  - XP awarded display
  - Auto-dismisses after 4 seconds
- [ ] Queue multiple badge awards — show sequentially with 500ms gap

#### Day 38–39: Profile & Achievements Screen

- [ ] `ProfileScreen`:
  - Avatar (from Firebase Auth or local picker via `react-native-image-picker`)
  - Name, current level badge, XP bar
  - Stats grid: total goals, milestones completed, current streak, destinations unlocked
  - Badge showcase (pinned top 3 badges)
  - Settings link
- [ ] `AchievementsScreen`:
  - All badges grid (earned = full color, unearned = grayscale with lock)
  - Badge detail modal on tap
  - XP history timeline
  - Level progression chart

#### Day 40: Rewards Polish

- [ ] Implement `RewardOrchestrator.ts` — coordinates all reward events after milestone completion:
  1. Award XP → animate XP bar
  2. Check level up → show level modal if applicable
  3. Unlock destination section → trigger reveal animation
  4. Check badge eligibility → show badge modal if earned
  5. Check goal completion → show goal complete celebration
  6. Check destination full unlock → show destination celebration
- [ ] Ensure reward sequence never overlaps — use async queue with `p-queue` library
- [ ] Add "Reward History" tab to profile showing all earned rewards chronologically

---

## 7. Phase 5 — Analytics (Week 9)

### Goals

Give students meaningful insight into their progress patterns. Charts should be informative and motivating, not overwhelming.

---

### Week 9 — Analytics & Insights

#### Day 41–42: Victory Native Charts Setup

- [ ] Install `victory-native` + `react-native-svg` (already installed)
- [ ] Create `src/components/charts/` directory with reusable chart components:
  - `XPProgressChart.tsx` — line chart of XP over time (last 30 days)
  - `GoalCompletionBar.tsx` — bar chart of goals completed per week
  - `CategoryPieChart.tsx` — pie chart of goal distribution by category
  - `MilestoneHeatmap.tsx` — GitHub-style contribution heatmap using `react-native-calendars`
  - `StreakHistoryChart.tsx` — bar chart of daily activity (last 14 days)

#### Day 43–44: Analytics Screen

- [ ] `AnalyticsScreen` layout:
  - Time range selector: Week / Month / All Time
  - Summary stats row: goals completed, milestones hit, XP earned, avg completion rate
  - XP trend line chart
  - Weekly goal completion bar chart
  - Category distribution pie chart
  - Activity heatmap (last 3 months)
  - "Best Week" and "Best Streak" highlight cards
- [ ] Implement `AnalyticsService.ts`:
  - `getXPTimeSeries(userId, days)` — aggregated XP by day
  - `getGoalCompletionRate(userId)` — percentage of started goals completed
  - `getMilestoneCompletionRate(userId)` — percentage of milestones hit on time
  - `getCategoryBreakdown(userId)` — goal count per category
  - `getActivityHeatmapData(userId, months)` — daily activity intensity map

#### Day 45: Insights Engine

- [ ] Implement `InsightsService.ts` — generates plain-language insights:
  - "You complete most milestones on Tuesdays"
  - "Your Academic goals have a 92% completion rate"
  - "You are 3 milestones away from unlocking the Space Station"
  - "Your current streak is your longest ever"
- [ ] Display top 3 insights as cards on Analytics screen
- [ ] Weekly progress report: auto-generated summary every Sunday, delivered as local notification

---

## 8. Phase 6 — Polish & Release (Week 10)

### Goals

Performance optimization, accessibility audit, final QA, and app store submission.

---

### Week 10 — Polish, QA & Submission

#### Day 46–47: Performance Optimization

- [ ] Profile with Flipper + React DevTools Profiler
- [ ] Implement `React.memo` on all list item components
- [ ] Replace `FlatList` with `FlashList` (`@shopify/flash-list`) for goal and milestone lists
- [ ] Lazy load Analytics screen charts (only render when tab is active)
- [ ] Image optimization: compress destination images, use `FastImage` (`react-native-fast-image`)
- [ ] Reduce JS bundle size: analyze with `react-native-bundle-visualizer`
- [ ] Ensure cold start time < 2 seconds on mid-range Android (Pixel 4a equivalent)
- [ ] Ensure 60fps scrolling on all list screens

#### Day 48: Accessibility Audit

- [ ] Add `accessibilityLabel` and `accessibilityHint` to all interactive elements
- [ ] Ensure all text meets WCAG AA contrast ratio (4.5:1 minimum)
- [ ] Test with TalkBack (Android) and VoiceOver (iOS)
- [ ] Support Dynamic Type (iOS) and font scaling (Android)
- [ ] Ensure touch targets are minimum 44x44 points
- [ ] Add `accessibilityRole` to all custom interactive components
- [ ] Test with reduced motion setting — disable Reanimated animations gracefully

#### Day 49: Final QA

- [ ] Full regression test on physical devices:
  - Android: Pixel 6 (Android 13), Samsung Galaxy A54 (Android 13)
  - iOS: iPhone 13 (iOS 16), iPhone SE 3rd gen (iOS 16)
- [ ] Test offline mode: disable network, complete milestones, re-enable, verify sync
- [ ] Test edge cases: 0 milestones, 8 milestones, goal with past due dates
- [ ] Test notification delivery on both platforms
- [ ] Verify SQLite migration runs cleanly on fresh install and upgrade
- [ ] Memory leak check: navigate through all screens 10 times, monitor heap

#### Day 50: App Store Submission

- [ ] See [App Store Submission Checklist](#17-app-store-submission-checklist)

---

## 9. Tech Stack Decisions & Justification

### React Native CLI (not Expo)

**Decision:** Use bare React Native CLI.  
**Justification:**

- `react-native-sqlite-storage` requires native module linking not supported in Expo Go
- `react-native-blur` requires native code modifications
- Full control over `android/` and `ios/` directories for custom build configurations
- Firebase SDK integration is cleaner without Expo's abstraction layer
- Production apps with complex native dependencies consistently hit Expo's managed workflow ceiling

### React Navigation v6

**Decision:** Stack + Bottom Tabs navigators from React Navigation v6.  
**Justification:**

- Industry standard for React Native navigation with the largest community
- Native stack navigator (`@react-navigation/native-stack`) uses native UINavigationController (iOS) and Fragment (Android) for true native performance
- Type-safe navigation with TypeScript generics
- Deep linking support required for push notification navigation
- Alternatives considered: React Native Navigation (Wix) — rejected due to higher setup complexity and smaller ecosystem

### Zustand

**Decision:** Zustand for global state management.  
**Justification:**

- Minimal boilerplate compared to Redux Toolkit — critical for a 10-week timeline
- Built-in `persist` middleware with AsyncStorage adapter for state hydration
- Slice pattern allows clean separation of auth, goal, gamification, and UI state
- No Provider wrapping required — stores are imported directly
- Excellent TypeScript support with full inference
- Alternatives considered: Redux Toolkit (rejected — overkill for this data complexity), Jotai (rejected — less mature persist story)

### React Native Reanimated 3

**Decision:** Reanimated 3 for all animations.  
**Justification:**

- Runs animations on the UI thread via JSI — no bridge overhead, true 60fps
- Required for the mosaic reveal animation (complex multi-step sequences)
- `useSharedValue`, `withSequence`, `withSpring`, `withTiming` cover all animation needs
- Gesture Handler integration for swipe-to-complete milestone gestures
- Alternatives considered: Animated API (rejected — JS thread, drops frames on complex sequences)

### Lottie React Native

**Decision:** Lottie for celebration and icon animations.  
**Justification:**

- Designer-friendly: animations created in After Effects, exported as JSON
- Used for: streak flame, level-up celebration, trophy unlock, badge earned
- Significantly higher quality than CSS/JS animations for complex motion
- Small file sizes (JSON, not video)
- Cross-platform consistent rendering

### Victory Native

**Decision:** Victory Native for analytics charts.  
**Justification:**

- React Native-native charting (not WebView-based) — critical for performance
- Consistent API with Victory Web for potential future web dashboard
- Supports line, bar, pie, and area charts needed for analytics screen
- SVG-based rendering via `react-native-svg` — crisp on all screen densities
- Alternatives considered: react-native-chart-kit (rejected — limited customization), Recharts (rejected — web only)

### react-native-sqlite-storage

**Decision:** SQLite via `react-native-sqlite-storage` for local persistence.  
**Justification:**

- Offline-first architecture requires a relational local database
- SQLite supports complex queries (joins, aggregations) needed for analytics
- ACID transactions ensure data integrity during milestone completion (XP + milestone + destination update atomically)
- Proven in production React Native apps
- Alternatives considered: WatermelonDB (rejected — higher complexity, overkill for this data volume), MMKV (rejected — key-value only, not suitable for relational data)

### Firebase Auth + Firestore

**Decision:** Firebase for authentication and cloud backup.  
**Justification:**

- Firebase Auth handles email/password + Google Sign-In with minimal code
- Firestore provides real-time sync capability for future multi-device support
- Generous free tier (Spark plan) sufficient for MVP user base
- `@react-native-firebase` is the most mature Firebase SDK for React Native
- **Important:** Firebase is optional — app is fully functional offline via SQLite
- Alternatives considered: Supabase (rejected — less mature React Native SDK), AWS Amplify (rejected — excessive complexity for auth + sync)

### react-native-push-notification

**Decision:** `react-native-push-notification` for local and remote notifications.  
**Justification:**

- Supports both local scheduled notifications (milestone reminders) and remote push (future feature)
- Works on Android and iOS with a unified API
- Required for streak reminder and milestone due date notifications
- Handles notification tap → deep link navigation

---

## 10. Data Models

All interfaces defined in `src/types/models.ts`:

```typescript
// ─── User ────────────────────────────────────────────────────────────────────

export type Level =
  | "Beginner"
  | "Explorer"
  | "Achiever"
  | "Champion"
  | "Legend";

export interface User {
  id: string; // UUID v4, matches Firebase Auth UID
  name: string;
  avatar: string | null; // local file URI or remote URL
  xp: number; // cumulative, never decreases
  level: Level;
  streak: number; // current consecutive day streak
  lastActiveDate: string | null; // ISO 8601 date string (YYYY-MM-DD)
  streakFreezes: number; // available streak freeze tokens
  createdAt: string; // ISO 8601 datetime
}

// ─── Goal ────────────────────────────────────────────────────────────────────

export type GoalCategory =
  | "Academic"
  | "Personal"
  | "Health"
  | "Creative"
  | "Career"
  | "Financial"
  | "Social";

export type GoalDifficulty = "easy" | "medium" | "hard" | "expert";

export type GoalStatus = "active" | "completed" | "archived" | "paused";

export interface Goal {
  id: string; // UUID v4
  userId: string; // references User.id
  title: string; // max 100 characters
  category: GoalCategory;
  destinationId: string; // references Destination.id
  milestones: Milestone[]; // ordered array, max 8
  startDate: string; // ISO 8601 date string
  endDate: string | null; // optional target completion date
  difficulty: GoalDifficulty;
  status: GoalStatus;
  createdAt: string;
  completedAt: string | null;
}

// ─── Milestone ───────────────────────────────────────────────────────────────

export interface Milestone {
  id: string; // UUID v4
  goalId: string; // references Goal.id
  title: string; // max 150 characters
  dueDate: string | null; // ISO 8601 date string
  completed: boolean;
  completedAt: string | null; // ISO 8601 datetime
  xpReward: number; // default 50, scales with difficulty
  unlocksSection: number; // 0-indexed section index in destination
  notes: string | null; // optional completion notes
  order: number; // display order within goal
}

// ─── Destination ─────────────────────────────────────────────────────────────

export interface Destination {
  id: string; // e.g., 'eiffel_tower'
  name: string;
  imageUrl: string; // local asset path (bundled) or remote URL
  totalSections: number; // matches number of milestones for associated goal
  unlockedSections: number[]; // array of unlocked section indices
  fullyUnlocked: boolean;
  unlockedAt: string | null; // ISO 8601 datetime of full unlock
  associatedGoalId: string | null;
}

// ─── Badge ───────────────────────────────────────────────────────────────────

export type BadgeCategory =
  | "streak"
  | "goal"
  | "speed"
  | "destination"
  | "subject"
  | "special";

export interface Badge {
  id: string; // e.g., 'streak_7', 'first_goal', 'speed_demon'
  name: string;
  description: string;
  icon: string; // icon name from react-native-vector-icons or local SVG
  category: BadgeCategory;
  xpReward: number; // XP awarded when badge is earned
  earnedAt: string | null; // ISO 8601 datetime, null if not earned
  isEarned: boolean;
  rarity: "common" | "rare" | "epic" | "legendary";
}

// ─── XP Event ────────────────────────────────────────────────────────────────

export type XPEventType =
  | "task_complete"
  | "milestone_complete"
  | "goal_complete"
  | "daily_check_in"
  | "streak_7_day"
  | "streak_30_day"
  | "destination_unlock"
  | "badge_earned";

export interface XPEvent {
  id: string;
  userId: string;
  eventType: XPEventType;
  xpAmount: number;
  referenceId: string | null; // milestone ID, goal ID, badge ID, etc.
  createdAt: string;
}

// ─── Navigation ──────────────────────────────────────────────────────────────

export type RootStackParamList = {
  Auth: undefined;
  App: undefined;
};

export type AuthStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

export type AppTabParamList = {
  Dashboard: undefined;
  Goals: undefined;
  Destinations: undefined;
  Analytics: undefined;
  Profile: undefined;
};

export type GoalStackParamList = {
  GoalList: undefined;
  GoalDetail: { goalId: string };
  GoalCreation: undefined;
  MilestoneDetail: { milestoneId: string; goalId: string };
};

export type DestinationStackParamList = {
  DestinationLibrary: undefined;
  DestinationDetail: { destinationId: string };
};
```

---

## 11. XP & Leveling System

### XP Award Table

| Action                     | XP Awarded | Notes                                |
| -------------------------- | ---------- | ------------------------------------ |
| Complete a task/sub-item   | +10 XP     | Future feature                       |
| Complete a milestone       | +50 XP     | Core action                          |
| Complete a goal            | +200 XP    | Awarded on top of final milestone XP |
| Daily check-in             | +5 XP      | Once per calendar day                |
| 7-day streak               | +100 XP    | Awarded on day 7, resets counter     |
| 30-day streak              | +500 XP    | Awarded on day 30                    |
| Destination fully unlocked | +500 XP    | One-time per destination             |
| Badge earned               | +25 XP     | Per badge                            |

### Level Thresholds

| Level    | XP Range      | Color            | Icon     | Perks                           |
| -------- | ------------- | ---------------- | -------- | ------------------------------- |
| Beginner | 0 – 200       | Gray `#6B7280`   | Seedling | Basic destinations unlocked     |
| Explorer | 201 – 500     | Blue `#3B82F6`   | Compass  | Streak freeze unlocked          |
| Achiever | 501 – 1,000   | Purple `#8B5CF6` | Star     | Custom avatar frames            |
| Champion | 1,001 – 2,000 | Amber `#F59E0B`  | Trophy   | Priority notification slots     |
| Legend   | 2,001+        | Red `#EF4444`    | Crown    | Exclusive destinations unlocked |

### XP Scaling by Difficulty

Milestone XP rewards scale with goal difficulty:

| Difficulty | Milestone XP Multiplier | Goal Completion XP |
| ---------- | ----------------------- | ------------------ |
| Easy       | 0.8x (40 XP)            | 160 XP             |
| Medium     | 1.0x (50 XP)            | 200 XP             |
| Hard       | 1.5x (75 XP)            | 300 XP             |
| Expert     | 2.0x (100 XP)           | 400 XP             |

### Level-Up Logic

```typescript
function calculateLevel(xp: number): Level {
  if (xp <= 200) return "Beginner";
  if (xp <= 500) return "Explorer";
  if (xp <= 1000) return "Achiever";
  if (xp <= 2000) return "Champion";
  return "Legend";
}

function getProgressToNextLevel(xp: number): number {
  const thresholds = [0, 200, 500, 1000, 2000];
  const currentIndex = thresholds.findLastIndex((t) => xp >= t);
  if (currentIndex === thresholds.length - 1) return 1.0; // Legend = maxed
  const levelStart = thresholds[currentIndex];
  const levelEnd = thresholds[currentIndex + 1];
  return (xp - levelStart) / (levelEnd - levelStart);
}
```

---

## 12. Gamification Mechanics

### Streak System

- A streak increments when the user completes at least one milestone on a given calendar day
- Streak is evaluated at midnight local time
- **Streak Freeze:** Earned at every 7-day streak milestone. Automatically consumed if user misses a day (user can disable auto-consume in settings)
- **Streak Recovery:** If streak is broken without a freeze, user sees a "Streak Lost" modal. No XP penalty — only the streak counter resets
- **Streak Milestones:** 3, 7, 14, 30, 60, 100 days — each triggers a badge and XP bonus

### Daily Check-In

- Separate from streak — a passive +5 XP for opening the app each day
- Recorded on first app open per calendar day
- Does not affect streak (streak requires milestone completion)

### Milestone Completion Rewards Sequence

When a user marks a milestone complete, the following sequence executes in order:

```
1. Validate completion (not already completed)
2. Write to SQLite (atomic transaction):
   a. Update milestone: completed = true, completedAt = now()
   b. Increment destination.unlockedSections
   c. Insert xp_event record
   d. Update user.xp
3. Update Zustand store (optimistic)
4. Trigger UI reward sequence:
   a. Milestone checkmark animation (200ms)
   b. XP float animation "+50 XP" (600ms)
   c. Destination section reveal animation (1200ms)
   d. [If level up] → Level Up modal (after reveal)
   e. [If badge earned] → Badge modal (after level modal)
   f. [If goal complete] → Goal complete celebration
   g. [If destination unlocked] → Destination unlock celebration
5. Sync to Firestore (background, non-blocking)
6. Schedule/cancel notifications as needed
```

### Anti-Frustration Design

- No XP loss mechanics — XP only goes up
- Streak freezes prevent accidental streak loss
- Archived goals do not count against completion rate
- Overdue milestones are highlighted but not penalized
- Users can edit milestone due dates without penalty

---

## 13. Destination Library

All destinations are bundled locally as high-resolution images (2048x2048px, JPEG, ~300KB each). Section definitions are stored in `src/constants/destinations.ts`.

| ID                 | Name             | Milestones | Sections | Reveal Pattern                                                       | Unlock XP |
| ------------------ | ---------------- | ---------- | -------- | -------------------------------------------------------------------- | --------- |
| `eiffel_tower`     | Eiffel Tower     | 5          | 5        | Base → Arch → Mid → Upper → Beacon                                   | +500 XP   |
| `secret_garden`    | Secret Garden    | 4          | 4        | Ground → Flowers → Trees → Sky                                       | +500 XP   |
| `space_station`    | Space Station    | 7          | 7        | Core → Solar L → Solar R → Hab 1 → Hab 2 → Cupola → Docking          | +500 XP   |
| `ancient_pyramid`  | Ancient Pyramid  | 5          | 5        | Base → Lower → Mid → Upper → Capstone                                | +500 XP   |
| `underwater_world` | Underwater World | 6          | 6        | Seabed → Coral → Fish → Reef → Surface → Light                       | +500 XP   |
| `mountain_summit`  | Mountain Summit  | 5          | 5        | Valley → Forest → Snowline → Ridge → Peak                            | +500 XP   |
| `city_skyline`     | City Skyline     | 8          | 8        | Street → Low-rise → Mid-rise → Towers → Bridge → River → Sky → Stars | +500 XP   |
| `northern_lights`  | Northern Lights  | 4          | 4        | Horizon → Green → Purple → Full Aurora                               | +500 XP   |

### Section Definition Format

```typescript
// src/constants/destinations.ts
export const DESTINATION_SECTIONS: Record<string, SectionDefinition[]> = {
  eiffel_tower: [
    {
      index: 0,
      revealOrder: 0,
      clipPath: "M 0 800 L 400 800 L 400 1000 L 0 1000 Z", // base
      bounds: { x: 0, y: 800, width: 400, height: 200 },
    },
    // ... 4 more sections
  ],
  // ... 7 more destinations
};
```

### Destination Assignment Rules

- User selects destination during goal creation
- Each destination can only be assigned to one active goal at a time
- Completed destinations are permanently added to the user's collection
- A destination can be re-assigned to a new goal after completion (creates a new instance)
- Locked destinations (Legend-tier) unlock at Level 5 (Legend)

---

## 14. Badge System

All badge definitions in `src/constants/badges.ts`. Evaluation logic in `BadgeService.ts`.

### Streak Badges

| Badge ID     | Name            | Trigger        | Rarity    | XP     |
| ------------ | --------------- | -------------- | --------- | ------ |
| `streak_3`   | On a Roll       | 3-day streak   | Common    | +25 XP |
| `streak_7`   | Week Warrior    | 7-day streak   | Common    | +25 XP |
| `streak_14`  | Fortnight Force | 14-day streak  | Rare      | +25 XP |
| `streak_30`  | Monthly Master  | 30-day streak  | Epic      | +25 XP |
| `streak_60`  | Unstoppable     | 60-day streak  | Epic      | +25 XP |
| `streak_100` | Century Legend  | 100-day streak | Legendary | +25 XP |

### Goal Badges

| Badge ID         | Name            | Trigger                           | Rarity    | XP     |
| ---------------- | --------------- | --------------------------------- | --------- | ------ |
| `first_goal`     | First Step      | Complete first goal               | Common    | +25 XP |
| `goal_5`         | Goal Getter     | Complete 5 goals                  | Rare      | +25 XP |
| `goal_10`        | Decade of Done  | Complete 10 goals                 | Epic      | +25 XP |
| `goal_25`        | Quarter Century | Complete 25 goals                 | Legendary | +25 XP |
| `all_categories` | Renaissance     | Complete a goal in every category | Legendary | +25 XP |

### Speed Badges

| Badge ID      | Name        | Trigger                                       | Rarity | XP     |
| ------------- | ----------- | --------------------------------------------- | ------ | ------ |
| `speed_demon` | Speed Demon | Complete a goal 7+ days before deadline       | Rare   | +25 XP |
| `early_bird`  | Early Bird  | Complete 3 milestones before their due dates  | Common | +25 XP |
| `lightning`   | Lightning   | Complete a goal in under 24 hours of creation | Epic   | +25 XP |

### Destination Badges

| Badge ID            | Name            | Trigger                          | Rarity    | XP     |
| ------------------- | --------------- | -------------------------------- | --------- | ------ |
| `first_destination` | World Traveler  | Unlock first destination         | Common    | +25 XP |
| `destination_3`     | Globe Trotter   | Unlock 3 destinations            | Rare      | +25 XP |
| `destination_all`   | World Conqueror | Unlock all 8 destinations        | Legendary | +25 XP |
| `space_explorer`    | Space Explorer  | Unlock Space Station destination | Rare      | +25 XP |

### Subject/Category Badges

| Badge ID         | Name           | Trigger                   | Rarity | XP     |
| ---------------- | -------------- | ------------------------- | ------ | ------ |
| `academic_ace`   | Academic Ace   | Complete 3 Academic goals | Common | +25 XP |
| `health_hero`    | Health Hero    | Complete 3 Health goals   | Common | +25 XP |
| `creative_mind`  | Creative Mind  | Complete 3 Creative goals | Common | +25 XP |
| `career_climber` | Career Climber | Complete 3 Career goals   | Rare   | +25 XP |

### Special Badges

| Badge ID        | Name          | Trigger                                                  | Rarity    | XP     |
| --------------- | ------------- | -------------------------------------------------------- | --------- | ------ |
| `legend_level`  | Legend        | Reach Legend level                                       | Legendary | +25 XP |
| `night_owl`     | Night Owl     | Complete a milestone between midnight and 4 AM           | Rare      | +25 XP |
| `comeback_kid`  | Comeback Kid  | Resume a paused goal and complete it                     | Rare      | +25 XP |
| `perfectionist` | Perfectionist | Complete all milestones before their due dates in a goal | Epic      | +25 XP |

---

## 15. API Architecture

### Service Layer Architecture

```
src/
├── services/
│   ├── database/
│   │   ├── DatabaseService.ts          # SQLite connection singleton
│   │   ├── migrations/
│   │   │   ├── 001_initial_schema.sql
│   │   │   ├── 002_xp_events.sql
│   │   │   └── 003_streak_tracking.sql
│   │   └── repositories/
│   │       ├── UserRepository.ts
│   │       ├── GoalRepository.ts
│   │       ├── MilestoneRepository.ts
│   │       ├── DestinationRepository.ts
│   │       └── BadgeRepository.ts
│   ├── AuthService.ts                  # Firebase Auth wrapper
│   ├── SyncService.ts                  # SQLite ↔ Firestore sync
│   ├── XPService.ts                    # XP calculation and award
│   ├── StreakService.ts                # Streak tracking and evaluation
│   ├── BadgeService.ts                 # Badge evaluation and award
│   ├── NotificationService.ts          # Push notification scheduling
│   ├── AnalyticsService.ts             # Data aggregation for charts
│   ├── InsightsService.ts              # Plain-language insight generation
│   └── RewardOrchestrator.ts           # Coordinates all reward sequences
```

### Repository Pattern

Each repository follows this interface contract:

```typescript
interface IRepository<T> {
  findById(id: string): Promise<T | null>;
  findAll(userId: string): Promise<T[]>;
  create(entity: Omit<T, "id" | "createdAt">): Promise<T>;
  update(id: string, updates: Partial<T>): Promise<T>;
  delete(id: string): Promise<void>;
}
```

### Firestore Collection Structure

```
/users/{userId}
  - name, avatar, xp, level, streak, lastActiveDate

/users/{userId}/goals/{goalId}
  - title, category, destinationId, startDate, endDate, difficulty, status

/users/{userId}/goals/{goalId}/milestones/{milestoneId}
  - title, dueDate, completed, completedAt, xpReward, unlocksSection

/users/{userId}/destinations/{destinationId}
  - unlockedSections, fullyUnlocked, unlockedAt

/users/{userId}/badges/{badgeId}
  - isEarned, earnedAt

/users/{userId}/xpEvents/{eventId}
  - eventType, xpAmount, referenceId, createdAt
```

### Sync Strategy

```typescript
// SyncService.ts — simplified sync flow
class SyncService {
  // Called after every local write
  async pushToFirestore(entity: SyncableEntity): Promise<void> {
    if (!this.isOnline) {
      this.addToSyncQueue(entity);
      return;
    }
    await this.writeToFirestore(entity);
  }

  // Called on app foreground after offline period
  async processSyncQueue(): Promise<void> {
    const queue = await this.getSyncQueue();
    for (const item of queue) {
      await this.writeToFirestore(item);
      await this.removeFromQueue(item.id);
    }
  }

  // Called on first login on new device
  async pullFromFirestore(userId: string): Promise<void> {
    const remoteData = await this.fetchAllUserData(userId);
    await this.mergeIntoSQLite(remoteData);
  }
}
```

### Error Handling Strategy

```typescript
// All service methods use Result type pattern
type Result<T, E = AppError> =
  | { success: true; data: T }
  | { success: false; error: E };

interface AppError {
  code: string;
  message: string;
  userMessage: string; // safe to display to user
  originalError?: unknown;
}
```

---

## 16. Testing Strategy

### Testing Stack

| Tool                         | Purpose                                     |
| ---------------------------- | ------------------------------------------- |
| Jest                         | Unit and integration test runner            |
| React Native Testing Library | Component rendering and interaction tests   |
| Detox                        | End-to-end tests on real devices/simulators |
| MSW (Mock Service Worker)    | Firebase API mocking in tests               |

### Unit Tests (Target: 80% coverage on services)

**XPService tests:**

```
- awardXP correctly increments user XP
- awardXP writes to xp_events audit table
- calculateLevel returns correct level for boundary XP values
- getProgressToNextLevel returns 0.0 at level start, 1.0 at Legend
- XP scaling applies correctly per difficulty
```

**StreakService tests:**

```
- recordCheckIn is idempotent (double call same day = 1 record)
- calculateStreak returns 0 for no check-ins
- calculateStreak returns correct count for consecutive days
- calculateStreak resets on gap day
- isStreakAtRisk returns true after 6 PM with no check-in
- Streak freeze is consumed on missed day (when auto-consume enabled)
```

**BadgeService tests:**

```
- checkAndAwardBadges returns empty array when no badges earned
- streak_7 badge awarded exactly on 7th consecutive day
- first_goal badge awarded on first goal completion
- speed_demon badge awarded when goal completed 7+ days early
- Badge not awarded twice (idempotent)
```

**Repository tests (in-memory SQLite):**

```
- GoalRepository.create persists all fields correctly
- MilestoneRepository.update sets completedAt on completion
- DestinationRepository.incrementUnlockedSections is atomic
- UserRepository.updateXP never decrements XP
```

### Component Tests

```
- DashboardScreen renders streak count correctly
- GoalCreationScreen validates required fields
- MosaicReveal renders correct number of sections
- MosaicReveal shows blur on locked sections
- XP progress bar width matches XP percentage
- BadgeEarnedModal displays badge name and XP
```

### End-to-End Tests (Detox)

```
E2E Suite 1: Auth Flow
  - User can register with email and password
  - User can log in with existing credentials
  - User sees error on invalid credentials
  - User can reset password

E2E Suite 2: Goal Creation
  - User can create a goal with 3 milestones
  - Goal appears on dashboard after creation
  - Milestones appear in goal detail screen

E2E Suite 3: Milestone Completion
  - User can mark milestone as complete
  - XP increases after milestone completion
  - Destination section count increments
  - Confetti appears on final milestone completion

E2E Suite 4: Streak
  - Daily check-in XP awarded on first open
  - Streak counter increments after milestone completion
```

### Test File Structure

```
src/
├── __tests__/
│   ├── services/
│   │   ├── XPService.test.ts
│   │   ├── StreakService.test.ts
│   │   ├── BadgeService.test.ts
│   │   └── SyncService.test.ts
│   ├── repositories/
│   │   ├── GoalRepository.test.ts
│   │   └── MilestoneRepository.test.ts
│   └── components/
│       ├── MosaicReveal.test.tsx
│       └── XPProgressBar.test.tsx
e2e/
├── auth.e2e.ts
├── goalCreation.e2e.ts
├── milestoneCompletion.e2e.ts
└── streak.e2e.ts
```

### CI/CD Pipeline

```yaml
# .github/workflows/ci.yml (outline)
on: [push, pull_request]
jobs:
  test:
    - Install dependencies
    - Run TypeScript type check
    - Run ESLint
    - Run Jest unit tests with coverage
    - Upload coverage to Codecov
  e2e-android:
    - Build Android debug APK
    - Run Detox E2E on Android emulator
  e2e-ios:
    - Build iOS simulator build
    - Run Detox E2E on iOS simulator
```

---

## 17. App Store Submission Checklist

### Pre-Submission (Both Platforms)

#### Code & Build

- [ ] All TypeScript errors resolved (`tsc --noEmit` passes clean)
- [ ] ESLint passes with zero warnings
- [ ] All unit tests passing (`jest --coverage` > 80%)
- [ ] E2E tests passing on both platforms
- [ ] Production build tested on physical devices (not just simulators)
- [ ] No `console.log` statements in production build (use `__DEV__` guard)
- [ ] Environment variables set for production (Firebase prod project, not dev)
- [ ] ProGuard rules configured for Android release build
- [ ] Bitcode enabled for iOS release build
- [ ] App version and build number incremented

#### Assets

- [ ] App icon: 1024x1024px PNG (no alpha channel) for both platforms
- [ ] Splash screen: configured for all device sizes
- [ ] All destination images optimized (< 400KB each)
- [ ] Lottie animation files included in bundle
- [ ] No placeholder or test assets in production build

#### Privacy & Legal

- [ ] Privacy Policy URL live and accessible
- [ ] Terms of Service URL live and accessible
- [ ] Data collection disclosure accurate (Firebase Analytics, if used)
- [ ] COPPA compliance reviewed (app targets 13+, not under 13)
- [ ] GDPR compliance: data deletion flow implemented in Profile > Settings

#### Permissions

- [ ] Notification permission: requested post-onboarding with clear rationale
- [ ] Camera/Photo Library permission: only requested when user taps avatar change
- [ ] All permission strings localized in `Info.plist` (iOS) and `AndroidManifest.xml`
- [ ] No permissions requested that are not used

---

### Google Play Store

#### Account & App Setup

- [ ] Google Play Developer account active ($25 one-time fee)
- [ ] App created in Google Play Console
- [ ] App signing configured (Play App Signing recommended)
- [ ] Target API level: Android 14 (API 34) minimum
- [ ] `minSdkVersion`: 24 (Android 7.0) — covers 95%+ of active devices

#### Store Listing

- [ ] App title: "Milestone - Student Progress Tracker" (max 50 chars)
- [ ] Short description: max 80 characters
- [ ] Full description: max 4,000 characters — include keywords naturally
- [ ] App category: Education
- [ ] Content rating: Complete IARC questionnaire (expected: Everyone / Teen)
- [ ] Screenshots: minimum 2, maximum 8 per device type (phone + tablet)
  - Phone: 1080x1920px or 1080x2340px
  - Tablet: 1200x1920px
- [ ] Feature graphic: 1024x500px
- [ ] Promo video: optional, YouTube URL (60-90 seconds recommended)

#### Release

- [ ] Internal testing track: distribute to 5–10 internal testers
- [ ] Closed testing (alpha): 20–50 external testers, 2-week feedback period
- [ ] Open testing (beta): optional, broader audience
- [ ] Production release: staged rollout at 10% → 25% → 50% → 100%
- [ ] Release notes written for first version

#### Technical Requirements

- [ ] AAB (Android App Bundle) format — not APK
- [ ] 64-bit support confirmed (`arm64-v8a` ABI included)
- [ ] App size < 150MB (AAB) — use on-demand delivery for large assets if needed
- [ ] `android:exported` set correctly for all activities/receivers in manifest
- [ ] Firebase `google-services.json` for production project included

---

### Apple App Store

#### Account & App Setup

- [ ] Apple Developer Program membership active ($99/year)
- [ ] App ID created in Apple Developer portal with correct bundle ID
- [ ] Certificates and provisioning profiles configured (Distribution)
- [ ] App created in App Store Connect
- [ ] TestFlight configured for internal testing

#### Store Listing

- [ ] App name: "Milestone" (max 30 chars)
- [ ] Subtitle: "Student Progress Tracker" (max 30 chars)
- [ ] Description: max 4,000 characters
- [ ] Keywords: max 100 characters, comma-separated (no spaces after commas)
  - Suggested: `student,goals,tracker,milestone,progress,study,motivation,habit,planner,academic`
- [ ] Category: Primary — Education; Secondary — Productivity
- [ ] Age Rating: 4+ (no objectionable content)
- [ ] Screenshots required per device:
  - iPhone 6.9" (iPhone 16 Pro Max): 1320x2868px — 3 minimum, 10 maximum
  - iPhone 6.5" (iPhone 14 Plus): 1284x2778px
  - iPad Pro 13" (M4): 2064x2752px — required if iPad supported
- [ ] App Preview video: optional, 15–30 seconds, device-framed
- [ ] Support URL: live and accessible
- [ ] Marketing URL: optional

#### Technical Requirements

- [ ] Minimum iOS version: iOS 15.0 — covers 95%+ of active iPhones
- [ ] Universal binary: supports arm64 (required since Xcode 12)
- [ ] No private API usage (App Store review rejects on detection)
- [ ] No UIWebView usage (deprecated, rejected since April 2020)
- [ ] All `NSUsageDescription` keys present in `Info.plist`:
  - `NSUserNotificationsUsageDescription`
  - `NSPhotoLibraryUsageDescription` (if avatar picker enabled)
  - `NSCameraUsageDescription` (if camera avatar enabled)
- [ ] App Transport Security: no arbitrary loads without justification
- [ ] Exported Compliance: answer encryption export compliance questions
- [ ] Archive built with Xcode 16+ and submitted via Xcode Organizer or `xcrun altool`

#### TestFlight

- [ ] Internal testing: up to 100 testers (Apple ID required)
- [ ] External testing: up to 10,000 testers, requires Beta App Review (1–3 days)
- [ ] Beta testing period: minimum 1 week before production submission
- [ ] Collect and address all TestFlight feedback before submission

#### App Review

- [ ] Review notes prepared: explain any non-obvious features (e.g., destination unlock mechanic)
- [ ] Demo account credentials provided if login required for review
- [ ] All in-app purchases (if any) configured and tested in sandbox
- [ ] Expected review time: 24–48 hours for new apps
- [ ] Phased release: enable 7-day phased release (7% → 100% over 7 days)

---

## Appendix: File Structure

```
Milestone/
├── android/                          # Android native project
├── ios/                              # iOS native project
├── src/
│   ├── assets/
│   │   ├── images/
│   │   │   └── destinations/         # 8 destination images (2048x2048 JPEG)
│   │   ├── animations/               # Lottie JSON files
│   │   └── icons/                    # SVG icons
│   ├── components/
│   │   ├── common/                   # Button, Card, Input, Modal, etc.
│   │   ├── charts/                   # Victory Native chart wrappers
│   │   ├── destination/              # MosaicReveal, SectionReveal, DestinationCard
│   │   ├── gamification/             # XPBar, LevelBadge, StreakFlame, BadgeCard
│   │   └── goal/                     # GoalCard, MilestoneItem, ProgressBar
│   ├── constants/
│   │   ├── destinations.ts           # Section definitions for all 8 destinations
│   │   ├── badges.ts                 # All badge definitions
│   │   ├── levels.ts                 # Level thresholds and metadata
│   │   └── xp.ts                     # XP event amounts
│   ├── navigation/
│   │   ├── RootNavigator.tsx
│   │   ├── AuthNavigator.tsx
│   │   ├── AppNavigator.tsx
│   │   ├── GoalNavigator.tsx
│   │   └── DestinationNavigator.tsx
│   ├── screens/
│   │   ├── auth/
│   │   │   ├── SplashScreen.tsx
│   │   │   ├── OnboardingScreen.tsx
│   │   │   ├── LoginScreen.tsx
│   │   │   ├── RegisterScreen.tsx
│   │   │   └── ForgotPasswordScreen.tsx
│   │   ├── dashboard/
│   │   │   └── DashboardScreen.tsx
│   │   ├── goals/
│   │   │   ├── GoalListScreen.tsx
│   │   │   ├── GoalDetailScreen.tsx
│   │   │   ├── GoalCreationScreen.tsx
│   │   │   └── MilestoneDetailScreen.tsx
│   │   ├── destinations/
│   │   │   ├── DestinationLibraryScreen.tsx
│   │   │   └── DestinationDetailScreen.tsx
│   │   ├── analytics/
│   │   │   └── AnalyticsScreen.tsx
│   │   └── profile/
│   │       ├── ProfileScreen.tsx
│   │       ├── AchievementsScreen.tsx
│   │       └── SettingsScreen.tsx
│   ├── services/
│   │   ├── database/
│   │   │   ├── DatabaseService.ts
│   │   │   ├── migrations/
│   │   │   └── repositories/
│   │   ├── AuthService.ts
│   │   ├── SyncService.ts
│   │   ├── XPService.ts
│   │   ├── StreakService.ts
│   │   ├── BadgeService.ts
│   │   ├── NotificationService.ts
│   │   ├── AnalyticsService.ts
│   │   ├── InsightsService.ts
│   │   └── RewardOrchestrator.ts
│   ├── store/
│   │   ├── useAuthStore.ts
│   │   ├── useGoalStore.ts
│   │   ├── useDestinationStore.ts
│   │   ├── useGamificationStore.ts
│   │   ├── useUIStore.ts
│   │   └── index.ts
│   ├── types/
│   │   ├── models.ts                 # All data model interfaces
│   │   ├── navigation.ts             # Navigation param lists
│   │   └── api.ts                    # Result types, error types
│   ├── utils/
│   │   ├── uuid.ts                   # UUID v4 generator
│   │   ├── date.ts                   # Date formatting and comparison helpers
│   │   ├── xp.ts                     # XP calculation pure functions
│   │   └── validation.ts             # Zod schemas
│   └── hooks/
│       ├── useUnlockCelebration.ts
│       ├── useRewardQueue.ts
│       ├── useStreak.ts
│       └── useXPAnimation.ts
├── e2e/                              # Detox E2E tests
├── __tests__/                        # Jest unit tests
├── .env.development
├── .env.production
├── babel.config.js
├── tsconfig.json
├── jest.config.js
├── .eslintrc.js
├── .prettierrc
└── ROADMAP.md
```

---

_This roadmap is a living document. Update phase completion status, adjust timelines based on velocity, and log architectural decisions as they are made._
