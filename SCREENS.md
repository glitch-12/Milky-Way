# Milestone — Screen Documentation

### React Native CLI | Student Progress Tracker

### 18 Screens | Android + iOS

---

## Table of Contents

1. [Splash Screen](#1-splash-screen)
2. [Onboarding (3 Slides)](#2-onboarding-3-slides)
3. [Login / Register](#3-login--register)
4. [Profile Setup](#4-profile-setup)
5. [Home Dashboard](#5-home-dashboard)
6. [Goal Creation](#6-goal-creation)
7. [Goal Detail](#7-goal-detail)
8. [Milestone Tracker](#8-milestone-tracker)
9. [Destination Unlock](#9-destination-unlock)
10. [Rewards & Badges](#10-rewards--badges)
11. [Progress Charts](#11-progress-charts)
12. [Streak Calendar](#12-streak-calendar)
13. [Leaderboard](#13-leaderboard)
14. [Daily Check-in](#14-daily-check-in)
15. [Subject / Category Manager](#15-subject--category-manager)
16. [Notifications & Reminders](#16-notifications--reminders)
17. [Settings](#17-settings)
18. [Profile Screen](#18-profile-screen)

---

## Legend

```
┌─────────────────────────┐   Top border of screen/card
│                         │   Content area
├─────────────────────────┤   Section divider
└─────────────────────────┘   Bottom border
[  Button Text  ]             Tappable button
( o )                         Radio / toggle selected
(   )                         Radio / toggle unselected
[x]                           Checkbox checked
[ ]                           Checkbox unchecked
▓▓▓▓▓▓▓░░░░░░░░░             Progress bar (filled / empty)
~~~~                          Image / illustration placeholder
◉                             Active nav tab
○                             Inactive nav tab
▼                             Dropdown indicator
⋮                             More options / overflow menu
★                             Filled star / badge earned
☆                             Empty star / badge locked
```

---

## 1. Splash Screen

### Purpose

Entry point of the app. Displays the brand logo with an animated reveal, initializes local SQLite database, checks authentication state, and routes the user to Onboarding (first launch) or Home Dashboard (returning user).

### ASCII Wireframe

```
┌───────────────────────────┐
│                           │  <- Status bar (transparent)
│                           │
│                           │
│                           │
│                           │
│       ┌─────────┐         │
│       │  ~~~~~  │         │  <- App logo mark (SVG animated)
│       │  ~ M ~  │         │     Scale-in + fade-in
│       │  ~~~~~  │         │     Reanimated spring
│       └─────────┘         │
│                           │
│      M I L E S T O N E   │  <- Wordmark (letter-by-letter reveal)
│                           │
│   Student Progress Tracker│  <- Tagline (fade in, 400ms delay)
│                           │
│                           │
│                           │
│      ████████████████     │  <- Lottie loading ring (subtle)
│                           │
│                           │
│                           │
│                           │
│                           │
│                           │
│         v1.0.0            │  <- Version label (opacity: 0.4)
└───────────────────────────┘
```

### UI Components

| Component        | Library / Type               | Notes                                    |
| ---------------- | ---------------------------- | ---------------------------------------- |
| `StatusBar`      | RN Core                      | Translucent, light content               |
| `Animated.View`  | Reanimated 3                 | Logo container with spring scale         |
| `SvgLogo`        | react-native-svg             | Custom M mark SVG                        |
| `Animated.Text`  | Reanimated 3                 | Wordmark staggered letter reveal         |
| `LottieView`     | lottie-react-native          | Circular loading indicator               |
| `Text`           | RN Core                      | Tagline + version                        |
| `LinearGradient` | react-native-linear-gradient | Background: deep indigo to midnight blue |

### Navigation Flow

```
App Launch
    |
    +-- First launch (no auth token)  -->  Onboarding Screen
    +-- Auth token exists, valid      -->  Home Dashboard
    +-- Auth token exists, expired    -->  Login / Register
```

### State Managed

```
Local (component):
  - animationPhase: 'logo' | 'wordmark' | 'tagline' | 'loading'
  - initComplete: boolean

Zustand (authStore):
  - isAuthenticated: boolean
  - user: User | null

Side Effects:
  - SQLite DB initialization
  - AsyncStorage token check
  - Firebase Auth state listener (if enabled)
```

### Key Interactions & Animations

- **Logo reveal**: `withSpring` scale from 0.3 to 1.0, opacity 0 to 1, duration 600ms
- **Wordmark**: Each letter animates with `withDelay` stagger (30ms per letter), translateY -20 to 0
- **Tagline**: `withTiming` fade-in at 800ms offset
- **Lottie ring**: Plays once, triggers navigation on completion (~1800ms total)
- **Background**: Radial gradient pulse using `withRepeat` + `withSequence` (subtle breathing)
- **Navigation**: `replace` (no back stack) to prevent returning to splash

### Special Notes

- Total splash duration: 2200ms minimum, extended if DB init takes longer
- No user interaction required; fully automatic
- Must handle cold start vs warm start (skip animation on warm start)
- SQLite schema migration runs here if version mismatch detected
- Haptic feedback disabled on this screen

---

## 2. Onboarding (3 Slides)

### Purpose

Introduces new users to the three core concepts of the app: setting goals with milestones, unlocking destination images as rewards, and tracking progress with streaks. Shown only on first launch. Skippable.

### ASCII Wireframe — Slide 1 of 3

```
┌───────────────────────────┐
│                           │  <- Status bar (transparent)
│                        Skip│  <- Skip button (top-right, ghost)
│                           │
│  ┌─────────────────────┐  │
│  │  ~~~~~~~~~~~~~~~~~~~│  │
│  │  ~                 ~│  │
│  │  ~   [Lottie Anim] ~│  │  <- Full-width illustration
│  │  ~   Goal + Steps  ~│  │     Lottie: student writing goals
│  │  ~                 ~│  │     Height: ~45% of screen
│  │  ~~~~~~~~~~~~~~~~~~~│  │
│  └─────────────────────┘  │
│                           │
│   Set Goals That Matter   │  <- Slide title (bold, 26sp)
│                           │
│  Break your ambitions into│  <- Body text (16sp, centered,
│  milestones. Each step    │     2-line max, muted color)
│  brings you closer.       │
│                           │
│                           │
│         [=]  o  o         │  <- Page indicator dots
│                           │     Active dot expands (width anim)
│                           │
│  ┌─────────────────────┐  │
│  │      Next  ->       │  │  <- Primary CTA button
│  └─────────────────────┘  │
│                           │
└───────────────────────────┘
```

### ASCII Wireframe — Slide 2 of 3

```
┌───────────────────────────┐
│                           │
│                        Skip│
│                           │
│  ┌─────────────────────┐  │
│  │  ~~~~~~~~~~~~~~~~~~~│  │
│  │  ~                 ~│  │
│  │  ~  [Lottie Anim]  ~│  │  <- Lottie: mosaic tiles revealing
│  │  ~  Puzzle Reveal  ~│  │     destination image piece by piece
│  │  ~                 ~│  │
│  │  ~~~~~~~~~~~~~~~~~~~│  │
│  └─────────────────────┘  │
│                           │
│  Unlock Hidden Worlds     │  <- Slide title
│                           │
│  Complete milestones to   │
│  reveal stunning travel   │
│  destinations piece by    │
│  piece.                   │
│                           │
│         o  [=]  o         │  <- Dot 2 active
│                           │
│  ┌─────────────────────┐  │
│  │      Next  ->       │  │
│  └─────────────────────┘  │
│                           │
└───────────────────────────┘
```

### ASCII Wireframe — Slide 3 of 3

```
┌───────────────────────────┐
│                           │
│                        Skip│
│                           │
│  ┌─────────────────────┐  │
│  │  ~~~~~~~~~~~~~~~~~~~│  │
│  │  ~                 ~│  │
│  │  ~  [Lottie Anim]  ~│  │  <- Lottie: streak fire + calendar
│  │  ~  Streak + XP    ~│  │
│  │  ~                 ~│  │
│  │  ~~~~~~~~~~~~~~~~~~~│  │
│  └─────────────────────┘  │
│                           │
│  Build Winning Streaks    │  <- Slide title
│                           │
│  Check in daily, earn XP, │
│  climb levels and collect │
│  badges along the way.    │
│                           │
│         o  o  [=]         │  <- Dot 3 active
│                           │
│  ┌─────────────────────┐  │
│  │   Get Started  ->   │  │  <- CTA changes on last slide
│  └─────────────────────┘  │
│                           │
└───────────────────────────┘
```

### UI Components

| Component               | Library / Type               | Notes                                       |
| ----------------------- | ---------------------------- | ------------------------------------------- |
| `FlatList` (horizontal) | RN Core                      | Paginated, `pagingEnabled`, `scrollEnabled` |
| `LottieView`            | lottie-react-native          | Per-slide illustration, plays on focus      |
| `Animated.View`         | Reanimated 3                 | Slide content fade + translateX             |
| `Text`                  | RN Core                      | Title (bold), body (regular)                |
| `TouchableOpacity`      | RN Core                      | Skip button, Next/Get Started button        |
| `View` (dot indicators) | RN Core                      | Animated width expansion on active          |
| `LinearGradient`        | react-native-linear-gradient | Slide background gradient per slide         |
| `StatusBar`             | RN Core                      | Transparent                                 |

### Navigation Flow

```
Splash Screen
    |
    +--> Onboarding (first launch only)
              |
              +-- Skip (any slide)  -->  Login / Register
              +-- Get Started       -->  Login / Register
```

### State Managed

```
Local (component):
  - currentSlide: 0 | 1 | 2
  - scrollX: Animated.Value (shared value for dot interpolation)

Zustand (appStore):
  - hasSeenOnboarding: boolean  (persisted to AsyncStorage)
```

### Key Interactions & Animations

- **Swipe gesture**: Native horizontal scroll with momentum
- **Dot indicator**: Active dot width animates from 8px to 24px using `withSpring`
- **Slide transition**: Parallax effect — illustration moves at 0.5x scroll speed
- **Lottie**: Each animation plays when slide comes into view (via `onViewableItemsChanged`)
- **Skip button**: Fades out on last slide using scroll interpolation
- **CTA button**: Text morphs from "Next" to "Get Started" on slide 3 with crossfade
- **Background gradient**: Interpolates color between slides (indigo to teal to amber)

### Special Notes

- `AsyncStorage.setItem('hasSeenOnboarding', 'true')` on completion or skip
- Slides are pre-rendered (not lazy) to avoid Lottie load jank
- Accessibility: each slide has `accessibilityLabel` for screen readers
- RTL layout supported via `FlatList` `inverted` prop detection

---

## 3. Login / Register

### Purpose

Unified authentication screen with tab-based toggle between Login and Register flows. Supports email/password auth and optional Google Sign-In via Firebase Auth. Includes form validation and error handling.

### ASCII Wireframe — Login Tab

```
┌───────────────────────────┐
│                           │  <- Status bar
│                           │
│       ┌─────────┐         │
│       │  ~ M ~  │         │  <- Logo mark (small, 48px)
│       └─────────┘         │
│      M I L E S T O N E   │
│                           │
│  ┌──────────┬──────────┐  │
│  │  Login   │ Register │  │  <- Segmented control tabs
│  └──────────┴──────────┘  │     Active tab: underline + bold
│                           │
│  ┌─────────────────────┐  │
│  │ Email               │  │  <- TextInput (email keyboard)
│  │ student@email.com   │  │     Floating label animation
│  └─────────────────────┘  │
│                           │
│  ┌─────────────────────┐  │
│  │ Password            │  │  <- TextInput (secureTextEntry)
│  │ ............        │  │
│  │                 [o] │  │  <- Toggle visibility icon
│  └─────────────────────┘  │
│                           │
│              Forgot Password?  <- Text link (right-aligned)
│                           │
│  ┌─────────────────────┐  │
│  │       Log In        │  │  <- Primary button
│  └─────────────────────┘  │
│                           │
│  ----------- or ----------│  <- Divider with label
│                           │
│  ┌─────────────────────┐  │
│  │  [G]  Sign in with  │  │  <- Google OAuth button
│  │       Google        │  │
│  └─────────────────────┘  │
│                           │
│  ! Invalid credentials    │  <- Error message (red, animated)
│                           │
└───────────────────────────┘
```

### ASCII Wireframe — Register Tab

```
┌───────────────────────────┐
│                           │
│       ┌─────────┐         │
│       │  ~ M ~  │         │
│       └─────────┘         │
│      M I L E S T O N E   │
│                           │
│  ┌──────────┬──────────┐  │
│  │  Login   │ Register │  │  <- Register tab active
│  └──────────┴──────────┘  │
│                           │
│  ┌─────────────────────┐  │
│  │ Full Name           │  │  <- Additional field for register
│  │ Jane Smith          │  │
│  └─────────────────────┘  │
│                           │
│  ┌─────────────────────┐  │
│  │ Email               │  │
│  │ student@email.com   │  │
│  └─────────────────────┘  │
│                           │
│  ┌─────────────────────┐  │
│  │ Password            │  │
│  │ ............        │  │
│  └─────────────────────┘  │
│                           │
│  ┌─────────────────────┐  │
│  │ Confirm Password    │  │
│  │ ............        │  │
│  └─────────────────────┘  │
│                           │
│  Password strength:       │
│  ▓▓▓▓▓▓▓░░░░░░░  Strong  │  <- Password strength meter
│                           │
│  ┌─────────────────────┐  │
│  │    Create Account   │  │
│  └─────────────────────┘  │
│                           │
│  ----------- or ----------│
│                           │
│  ┌─────────────────────┐  │
│  │  [G]  Sign up with  │  │
│  │       Google        │  │
│  └─────────────────────┘  │
└───────────────────────────┘
```

### UI Components

| Component                       | Library / Type | Notes                            |
| ------------------------------- | -------------- | -------------------------------- |
| `KeyboardAvoidingView`          | RN Core        | Platform-aware keyboard handling |
| `ScrollView`                    | RN Core        | Allows scroll when keyboard open |
| `Animated.View` (tab indicator) | Reanimated 3   | Sliding underline between tabs   |
| `TextInput`                     | RN Core        | Floating label via Reanimated    |
| `TouchableOpacity`              | RN Core        | Show/hide password toggle        |
| `View` (strength meter)         | RN Core        | Animated width based on score    |
| `TouchableOpacity` (Google)     | RN Core        | Google Sign-In button            |
| `Text` (error)                  | RN Core        | Shake animation on error         |
| `ActivityIndicator`             | RN Core        | Loading state on submit          |

### Navigation Flow

```
Onboarding / Splash
    |
    +--> Login / Register
              |
              +-- Successful Login    -->  Home Dashboard
              +-- Successful Register -->  Profile Setup
              +-- Forgot Password     -->  (Modal: reset email sent)
              +-- Google Sign-In      -->  Profile Setup (new) or Home (existing)
```

### State Managed

```
Local (component):
  - activeTab: 'login' | 'register'
  - email, password, name, confirmPassword: string
  - showPassword: boolean
  - isLoading: boolean
  - errorMessage: string | null
  - passwordStrength: 0-4

Zustand (authStore):
  - user: User | null
  - isAuthenticated: boolean
  - setUser(user: User): void
```

### Key Interactions & Animations

- **Tab switch**: Sliding underline indicator with `withSpring`, form fields crossfade
- **Floating label**: Label translates up + scales down when input focused/filled
- **Error shake**: `withSequence` translateX oscillation (+-8px, 4 cycles) on failed auth
- **Password strength**: Bar width animates with `withTiming`, color shifts red to orange to green
- **Button loading**: Text replaced by `ActivityIndicator`, button disabled during request
- **Keyboard**: `KeyboardAvoidingView` with `behavior='padding'` on iOS, `height` on Android

### Special Notes

- Firebase Auth errors mapped to user-friendly messages (no raw error codes shown)
- Email validated with regex before submission
- Password minimum 8 chars, 1 uppercase, 1 number enforced on register
- Google Sign-In requires `@react-native-google-signin/google-signin` package
- Biometric login (Face ID / Fingerprint) can be added as future enhancement
- Form state persists across tab switches (email field shared)

---

## 4. Profile Setup

### Purpose

One-time setup screen after registration. Collects avatar selection, display name confirmation, grade/year level, and primary study subjects. Creates the initial User record in SQLite and Firestore.

### ASCII Wireframe

```
┌───────────────────────────┐
│  <-                       │  <- Back (disabled — must complete)
│                           │
│   Set Up Your Profile     │  <- Screen title (24sp bold)
│   Step 1 of 2             │  <- Progress indicator
│                           │
│  ▓▓▓▓▓▓▓▓▓▓▓░░░░░░░░░░░  │  <- Step progress bar
│                           │
│  ┌─────────────────────┐  │
│  │                     │  │
│  │    ┌──────────┐     │  │
│  │    │  ~~~~~~  │     │  │  <- Avatar circle (80px)
│  │    │  ~ :) ~  │     │  │     Tap to open avatar picker
│  │    │  ~~~~~~  │     │  │
│  │    └──────────┘     │  │
│  │    [ + Change ]     │  │  <- Tap label below avatar
│  │                     │  │
│  └─────────────────────┘  │
│                           │
│  ┌─────────────────────┐  │
│  │ Display Name        │  │  <- Pre-filled from auth name
│  │ Jane Smith          │  │
│  └─────────────────────┘  │
│                           │
│  Grade / Year Level    v  │  <- Dropdown picker
│  ┌─────────────────────┐  │
│  │  Year 10            │  │
│  └─────────────────────┘  │
│                           │
│  Primary Subjects         │  <- Multi-select chip grid
│  ┌────────┐ ┌──────────┐  │
│  │[x] Math│ │[x] Science│  │  <- Selected chips (filled)
│  └────────┘ └──────────┘  │
│  ┌────────┐ ┌──────────┐  │
│  │[ ] Eng │ │[ ] Hist  │  │  <- Unselected chips (outlined)
│  └────────┘ └──────────┘  │
│  ┌────────┐ ┌──────────┐  │
│  │[ ] Art │ │[ ] Music │  │
│  └────────┘ └──────────┘  │
│                           │
│  ┌─────────────────────┐  │
│  │    Continue  ->     │  │  <- Disabled until name + 1 subject
│  └─────────────────────┘  │
└───────────────────────────┘
```

### Avatar Picker (Bottom Sheet)

```
┌───────────────────────────┐
│  Choose Your Avatar       │  <- Bottom sheet modal
│  ─────────────────────    │
│                           │
│  ┌────┐ ┌────┐ ┌────┐    │
│  │ A  │ │ B  │ │ C  │    │  <- Row 1 of avatar options (SVG icons)
│  └────┘ └────┘ └────┘    │
│  ┌────┐ ┌────┐ ┌────┐    │
│  │ D  │ │ E  │ │ F  │    │  <- Row 2
│  └────┘ └────┘ └────┘    │
│  ┌────┐ ┌────┐ ┌────┐    │
│  │ G  │ │ H  │ │ I  │    │  <- Row 3
│  └────┘ └────┘ └────┘    │
│                           │
│  -------- or upload ------│
│                           │
│  ┌─────────────────────┐  │
│  │   Choose from Camera│  │
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │  Choose from Gallery│  │
│  └─────────────────────┘  │
└───────────────────────────┘
```

### UI Components

| Component                      | Library / Type            | Notes                   |
| ------------------------------ | ------------------------- | ----------------------- |
| `ScrollView`                   | RN Core                   | Scrollable form         |
| `Animated.View` (progress bar) | Reanimated 3              | Step progress fill      |
| `TouchableOpacity` (avatar)    | RN Core                   | Opens bottom sheet      |
| `BottomSheet`                  | @gorhom/bottom-sheet      | Avatar picker modal     |
| `FlatList` (avatar grid)       | RN Core                   | 3-column avatar grid    |
| `TextInput`                    | RN Core                   | Display name            |
| `Modal` / `Picker`             | RN Core                   | Grade level dropdown    |
| `TouchableOpacity` (chips)     | RN Core                   | Subject selection chips |
| `TouchableOpacity` (CTA)       | RN Core                   | Continue button         |
| `ImagePicker`                  | react-native-image-picker | Camera / gallery        |

### Navigation Flow

```
Login / Register (new account)
    |
    +--> Profile Setup
              |
              +--> Continue  -->  Home Dashboard (with welcome animation)
```

### State Managed

```
Local (component):
  - selectedAvatar: string (emoji key or image URI)
  - displayName: string
  - gradeLevel: string
  - selectedSubjects: string[]
  - currentStep: 1 | 2
  - isSubmitting: boolean

Zustand (userStore):
  - setUser(user: User): void
  - updateProfile(partial: Partial<User>): void
```

### Key Interactions & Animations

- **Avatar tap**: Bottom sheet slides up with `withSpring`
- **Avatar selection**: Selected avatar bounces with `withSpring` scale 1 to 1.2 to 1
- **Chip selection**: Fill animation with `withTiming` background color transition
- **Progress bar**: Fills to 50% on step 1, 100% on step 2
- **Continue button**: Pulses when all required fields are filled (attention animation)
- **Keyboard**: Scrolls form up to keep active input visible

### Special Notes

- Back navigation disabled — user must complete setup or log out
- Avatar icons rendered as SVG for consistent cross-platform appearance
- Subjects list sourced from `categories` table in SQLite
- Profile data written to both SQLite (offline) and Firestore (sync) on submit
- Initial XP grant: +50 for completing profile setup

---

## 5. Home Dashboard

### Purpose

The central hub of the app. Displays daily greeting, XP/level progress, active goals summary, today's milestones, destination unlock preview, streak status, and quick-action shortcuts. The most frequently visited screen.

### ASCII Wireframe

```
┌───────────────────────────┐
│ ========================= │  <- Status bar
│                           │
│  Good morning, Jane!      │  <- Greeting (personalized, 18sp)
│  Friday, 17 April 2026    │  <- Date subtitle (muted, 13sp)
│                      [o]  │  <- Notification bell (top-right)
│                           │
│  ┌─────────────────────┐  │
│  │  Level 3 · Achiever │  │  <- Level badge row
│  │  ▓▓▓▓▓▓▓▓░░░░░░░░  │  │  <- XP progress bar
│  │  620 / 1000 XP      │  │  <- XP label
│  └─────────────────────┘  │
│                           │
│  ┌──────┐ ┌──────┐ ┌────┐ │
│  │  [F] │ │ [S]  │ │[G] │ │  <- Quick stats row
│  │   7  │ │  12  │ │  3 │ │     [F]=Fire/Streak [S]=Star/Badge
│  │Streak│ │Badge │ │Goal│ │     [G]=Goal count
│  └──────┘ └──────┘ └────┘ │
│                           │
│  Today's Milestones       │  <- Section header
│  ─────────────────────    │
│  ┌─────────────────────┐  │
│  │ [ ] Read Chapter 5  │  │  <- Milestone card (swipeable)
│  │     Math · Due today│  │
│  │     +10 XP          │  │
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ [x] Solve 20 problems│  │  <- Completed milestone
│  │     Math · Done     │  │
│  └─────────────────────┘  │
│                           │
│  Active Goals          See All ->
│  ─────────────────────    │
│  <- [Goal Card 1] [Card 2]->  <- Horizontal scroll
│  ┌──────────────────┐     │
│  │ Math Excellence  │     │  <- Goal card
│  │ ▓▓▓▓▓░░░░░  60% │     │
│  │ 3 of 5 milestones│     │
│  │ [Eiffel Tower]   │     │  <- Destination thumbnail
│  └──────────────────┘     │
│                           │
│  Destination Preview      │  <- Section header
│  ─────────────────────    │
│  ┌─────────────────────┐  │
│  │ [##] [  ] [##] [  ] │  │  <- 2x4 mosaic preview
│  │ [  ] [##] [  ] [##] │  │     ## = revealed, spaces = locked
│  │ Eiffel Tower · 60%  │  │
│  └─────────────────────┘  │
│                           │
│  ┌────┬────┬────┬────┐    │
│  │Home│Goal│Stat│ Me │    │  <- Bottom tab bar
│  │ ◉  │ ○  │ ○  │ ○  │    │
│  └────┴────┴────┴────┘    │
└───────────────────────────┘
```

### UI Components

| Component                 | Library / Type               | Notes                                |
| ------------------------- | ---------------------------- | ------------------------------------ |
| `ScrollView`              | RN Core                      | Main content scroll                  |
| `Text` (greeting)         | RN Core                      | Dynamic time-based greeting          |
| `TouchableOpacity` (bell) | RN Core                      | Navigates to Notifications           |
| `Animated.View` (XP bar)  | Reanimated 3                 | Animated fill on mount               |
| `FlatList` (milestones)   | RN Core                      | Vertical list, swipe-to-complete     |
| `FlatList` (goals)        | RN Core                      | Horizontal scroll, `horizontal` prop |
| `GoalCard`                | Custom                       | Reusable goal summary card           |
| `DestinationPreview`      | Custom                       | Mini mosaic grid component           |
| `QuickStatBadge`          | Custom                       | Streak / Badge / Goal count          |
| `BottomTabBar`            | React Navigation             | Custom styled tab bar                |
| `Swipeable`               | react-native-gesture-handler | Milestone swipe-to-complete          |

### Navigation Flow

```
Home Dashboard
    |
    +-- Notification bell      -->  Notifications & Reminders
    +-- Milestone tap          -->  Milestone Tracker
    +-- Goal card tap          -->  Goal Detail
    +-- "See All" goals        -->  Goal Detail (list view)
    +-- Destination preview    -->  Destination Unlock
    +-- Streak badge           -->  Streak Calendar
    +-- FAB (+) button         -->  Goal Creation
    +-- Bottom tabs            -->  Goals / Stats / Profile
```

### State Managed

```
Zustand (userStore):
  - user: User (xp, level, streak, name, avatar)

Zustand (goalStore):
  - activeGoals: Goal[]
  - todayMilestones: Milestone[]
  - fetchGoals(): void
  - completeMilestone(id: string): void

Zustand (destinationStore):
  - activeDestination: Destination | null

Local (component):
  - greeting: string (computed from time of day)
  - isRefreshing: boolean (pull-to-refresh)
```

### Key Interactions & Animations

- **XP bar**: Animates from previous value to current on screen focus using `withTiming`
- **Milestone swipe**: Right swipe reveals green checkmark, triggers completion + XP toast
- **XP toast**: Slides in from top "+10 XP" with `withSpring`, auto-dismisses after 2s
- **Goal cards**: Horizontal scroll with snap-to-card behavior
- **Destination mosaic**: Subtle shimmer on locked tiles using `withRepeat`
- **Pull-to-refresh**: Custom Lottie refresh animation
- **Level-up**: If XP crosses threshold, full-screen level-up modal fires with confetti
- **Greeting**: Fades in on mount with `withTiming` opacity

### Special Notes

- Dashboard data fetched on `useFocusEffect` (refreshes when returning from other screens)
- Empty state shown if no active goals: "Create your first goal" CTA card
- Milestone completion triggers push notification scheduling for next milestone
- FAB (Floating Action Button) positioned above tab bar, morphs to X when tapped
- Performance: `FlatList` with `getItemLayout` for milestone list to avoid layout thrashing

---

## 6. Goal Creation

### Purpose

Multi-step wizard for creating a new goal. Collects goal title, category/subject, difficulty, start/end dates, milestone definitions, and destination selection. Validates each step before proceeding.

### ASCII Wireframe — Step 1: Goal Basics

```
┌───────────────────────────┐
│  <-   Create New Goal     │  <- Header with back
│       Step 1 of 4         │
│  ▓▓▓▓▓░░░░░░░░░░░░░░░░░  │  <- Step progress (25%)
│                           │
│  What's your goal?        │  <- Section label
│                           │
│  ┌─────────────────────┐  │
│  │ Goal Title          │  │  <- TextInput (large, multiline)
│  │ e.g. Master Algebra │  │
│  │                     │  │
│  └─────────────────────┘  │
│  0 / 80 characters        │  <- Character counter
│                           │
│  Category                 │
│  ┌────────┐ ┌──────────┐  │
│  │[x] Math│ │[ ] Sci   │  │  <- Category chips
│  └────────┘ └──────────┘  │
│  ┌────────┐ ┌──────────┐  │
│  │[ ] Eng │ │[ ] Hist  │  │
│  └────────┘ └──────────┘  │
│                           │
│  Difficulty               │
│  ┌──────┐ ┌──────┐ ┌────┐ │
│  │ Easy │ │Medium│ │Hard│ │  <- Difficulty selector
│  │  ( ) │ │  (o) │ │( ) │ │     Selected: filled circle
│  └──────┘ └──────┘ └────┘ │
│                           │
│  ┌─────────────────────┐  │
│  │      Next  ->       │  │
│  └─────────────────────┘  │
└───────────────────────────┘
```

### ASCII Wireframe — Step 2: Dates

```
┌───────────────────────────┐
│  <-   Create New Goal     │
│       Step 2 of 4         │
│  ▓▓▓▓▓▓▓▓▓▓░░░░░░░░░░░░  │  <- 50%
│                           │
│  Set your timeline        │
│                           │
│  Start Date               │
│  ┌─────────────────────┐  │
│  │  17 April 2026  [C] │  │  <- Date picker trigger [C]=calendar
│  └─────────────────────┘  │
│                           │
│  End Date (Deadline)      │
│  ┌─────────────────────┐  │
│  │  17 June 2026   [C] │  │
│  └─────────────────────┘  │
│                           │
│  Duration: 61 days        │  <- Computed label
│                           │
│  ┌──────────┬────────────┐│
│  │  <- Back │   Next ->  ││  <- Split navigation buttons
│  └──────────┴────────────┘│
└───────────────────────────┘
```

### ASCII Wireframe — Step 3: Milestones

```
┌───────────────────────────┐
│  <-   Create New Goal     │
│       Step 3 of 4         │
│  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░  │  <- 75%
│                           │
│  Define your milestones   │
│  (min 2, max 10)          │
│                           │
│  ┌─────────────────────┐  │
│  │ 1. Read Chapters 1-3│  │  <- Milestone item (editable)
│  │    Due: 1 May 2026  │  │
│  │    XP: +10          │  │
│  │                 [x] │  │  <- Delete milestone
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ 2. Complete Quiz 1  │  │
│  │    Due: 15 May 2026 │  │
│  │    XP: +10          │  │
│  │                 [x] │  │
│  └─────────────────────┘  │
│                           │
│  ┌─────────────────────┐  │
│  │   + Add Milestone   │  │  <- Add new milestone row
│  └─────────────────────┘  │
│                           │
│  Long-press to reorder    │  <- Hint text
│                           │
│  ┌──────────┬────────────┐│
│  │  <- Back │   Next ->  ││
│  └──────────┴────────────┘│
└───────────────────────────┘
```

### ASCII Wireframe — Step 4: Destination

```
┌───────────────────────────┐
│  <-   Create New Goal     │
│       Step 4 of 4         │
│  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓  │  <- 100%
│                           │
│  Choose your destination  │
│  Complete milestones to   │
│  reveal the full image!   │
│                           │
│  <- [Dest 1] [Dest 2] ->  │  <- Horizontal scroll
│                           │
│  ┌──────────────────────┐ │
│  │  ~~~~~~~~~~~~~~~~~~  │ │  <- Destination card
│  │  ~~ EIFFEL TOWER ~~  │ │     Blurred preview image
│  │  ~~~~~~~~~~~~~~~~~~  │ │
│  │  Eiffel Tower        │ │
│  │  5 milestones needed │ │
│  │  Paris, France       │ │
│  │  (o) Selected        │ │  <- Selection indicator
│  └──────────────────────┘ │
│                           │
│  ┌──────────────────────┐ │
│  │  ~~~~~~~~~~~~~~~~~~  │ │  <- Second destination card
│  │  ~~ SECRET GARDEN ~~ │ │
│  │  ~~~~~~~~~~~~~~~~~~  │ │
│  │  Secret Garden       │ │
│  │  4 milestones needed │ │
│  │  ( ) Select          │ │
│  └──────────────────────┘ │
│                           │
│  ┌──────────┬────────────┐│
│  │  <- Back │  Create!  ││  <- Create button (accent color)
│  └──────────┴────────────┘│
└───────────────────────────┘
```

### UI Components

| Component                  | Library / Type                         | Notes                           |
| -------------------------- | -------------------------------------- | ------------------------------- |
| `Animated.View` (progress) | Reanimated 3                           | Step progress bar               |
| `TextInput`                | RN Core                                | Goal title, milestone titles    |
| `Text` (counter)           | RN Core                                | Character count                 |
| `TouchableOpacity` (chips) | RN Core                                | Category + difficulty selection |
| `DateTimePicker`           | @react-native-community/datetimepicker | Date selection                  |
| `DraggableFlatList`        | react-native-draggable-flatlist        | Reorderable milestones          |
| `FlatList` (destinations)  | RN Core                                | Horizontal destination picker   |
| `BlurView`                 | @react-native-community/blur           | Destination image blur          |
| `TouchableOpacity` (CTA)   | RN Core                                | Next / Back / Create            |

### Navigation Flow

```
Home Dashboard (FAB) / Goal List
    |
    +--> Goal Creation (Step 1 -> 2 -> 3 -> 4)
              |
              +-- Create!  -->  Goal Detail (newly created goal)
              +-- Back     -->  Previous step (or dismiss)
```

### State Managed

```
Local (component):
  - currentStep: 1 | 2 | 3 | 4
  - goalTitle: string
  - category: string
  - difficulty: 'easy' | 'medium' | 'hard'
  - startDate: Date
  - endDate: Date
  - milestones: Partial<Milestone>[]
  - selectedDestinationId: string | null
  - isSubmitting: boolean

Zustand (goalStore):
  - createGoal(goal: Omit<Goal, 'id'>): Promise<Goal>
```

### Key Interactions & Animations

- **Step transition**: Slide left/right with `withSpring` translateX
- **Progress bar**: Fills incrementally per step with `withTiming`
- **Milestone drag**: Long-press activates drag handle, haptic feedback on reorder
- **Destination card**: Scale up on selection with `withSpring`, border highlight
- **Create button**: Morphs to loading spinner, then success checkmark on completion
- **Validation errors**: Fields shake with `withSequence` on invalid Next tap

### Special Notes

- Milestone count must match destination's `totalSections` (or user warned)
- Auto-assigns XP rewards: +10 per milestone, +50 per milestone completion, +200 goal
- Draft saving: form state persisted to AsyncStorage every 30s (auto-save)
- Destination images shown as blurred previews to build anticipation
- Milestone due dates must fall between goal start and end dates (validated)

---

## 7. Goal Detail

### Purpose

Detailed view of a single goal. Shows goal metadata, milestone list with completion status, destination unlock progress, and goal-level actions (edit, delete, mark complete). Central navigation hub for goal-related screens.

### ASCII Wireframe

```
┌───────────────────────────┐
│  <-   Goal Detail      [=]│  <- Header + overflow menu
│                           │
│  ┌─────────────────────┐  │
│  │  ~~~~~~~~~~~~~~~~~~~│  │  <- Destination hero image
│  │  ~~ EIFFEL TOWER ~~ │  │     Partially revealed mosaic
│  │  ~~~~~~~~~~~~~~~~~~~│  │     Height: ~200px
│  │  3 of 5 unlocked    │  │  <- Overlay label
│  └─────────────────────┘  │
│                           │
│  Math Excellence          │  <- Goal title (22sp bold)
│  Mathematics · Medium     │  <- Category · Difficulty (muted)
│                           │
│  ▓▓▓▓▓▓▓▓░░░░░░░░░░░░░  │  <- Overall progress bar
│  60% complete             │  <- Progress label
│                           │
│  ┌──────────┬────────────┐│
│  │ Start    │ End        ││  <- Date row
│  │ 17 Apr   │ 17 Jun     ││
│  └──────────┴────────────┘│
│                           │
│  Milestones               │  <- Section header
│  ─────────────────────    │
│  ┌─────────────────────┐  │
│  │ [v] Read Ch. 1-3    │  │  <- Completed milestone (green check)
│  │     Completed 20 Apr│  │
│  │     +10 XP earned   │  │
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ [v] Complete Quiz 1 │  │
│  │     Completed 5 May │  │
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ [ ] Read Ch. 4-6    │  │  <- Pending milestone
│  │     Due: 20 May 2026│  │
│  │     +10 XP          │  │
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ [ ] Final Exam Prep │  │
│  │     Due: 10 Jun 2026│  │
│  └─────────────────────┘  │
│                           │
│  ┌─────────────────────┐  │
│  │  View Full Progress │  │  <- Link to Progress Charts
│  └─────────────────────┘  │
│                           │
│  ┌─────────────────────┐  │
│  │  Mark Goal Complete │  │  <- Shown when all milestones done
│  └─────────────────────┘  │
└───────────────────────────┘
```

### Overflow Menu

```
┌─────────────────────┐
│  Edit Goal          │
│  Share Progress     │
│  Archive Goal       │
│  Delete Goal        │
└─────────────────────┘
```

### UI Components

| Component                  | Library / Type                  | Notes                     |
| -------------------------- | ------------------------------- | ------------------------- |
| `ScrollView`               | RN Core                         | Full-screen scroll        |
| `DestinationMosaic`        | Custom                          | Partial image reveal grid |
| `BlurView`                 | @react-native-community/blur    | Locked sections           |
| `Animated.View` (progress) | Reanimated 3                    | Progress bar              |
| `FlatList` (milestones)    | RN Core                         | Milestone list            |
| `MilestoneRow`             | Custom                          | Individual milestone item |
| `ActionSheet`              | @expo/react-native-action-sheet | Overflow menu             |
| `TouchableOpacity`         | RN Core                         | All tappable elements     |
| `Text`                     | RN Core                         | All text content          |

### Navigation Flow

```
Home Dashboard / Goal List
    |
    +--> Goal Detail
              |
              +-- Milestone tap       -->  Milestone Tracker
              +-- Destination image   -->  Destination Unlock
              +-- View Full Progress  -->  Progress Charts
              +-- Edit Goal           -->  Goal Creation (edit mode)
              +-- Mark Complete       -->  Destination Unlock (full reveal)
```

### State Managed

```
Zustand (goalStore):
  - selectedGoal: Goal | null
  - milestones: Milestone[]
  - updateMilestone(id: string, data: Partial<Milestone>): void
  - deleteGoal(id: string): void
  - completeGoal(id: string): void

Zustand (destinationStore):
  - getDestinationForGoal(goalId: string): Destination
```

### Key Interactions & Animations

- **Hero image**: Parallax scroll effect (image moves at 0.5x scroll speed)
- **Milestone completion**: Tap circle -> confirmation dialog -> check animates in, XP toast fires
- **Progress bar**: Animates to new value when milestone completed
- **Destination reveal**: Tapping hero image navigates to full Destination Unlock screen
- **Delete confirmation**: Bottom sheet with destructive action confirmation
- **Completed milestone**: Row background fades to light green with `withTiming`

### Special Notes

- Milestone completion from this screen also updates Home Dashboard state
- "Mark Goal Complete" only appears when all milestones are checked
- Goal completion triggers: +200 XP, destination full unlock animation, badge check
- Archived goals are hidden from Home but visible in a separate "Archived" filter
- Share progress generates a shareable image card (react-native-view-shot)

---

## 8. Milestone Tracker

### Purpose

Focused view for managing individual milestones within a goal. Allows marking milestones complete, adding notes/evidence, viewing due dates on a timeline, and setting reminders per milestone.

### ASCII Wireframe

```
┌───────────────────────────┐
│  <-   Milestone Tracker   │  <- Header
│       Math Excellence     │  <- Parent goal name (subtitle)
│                           │
│  ┌─────────────────────┐  │
│  │  2 of 5 Complete    │  │  <- Summary card
│  │  ▓▓▓▓░░░░░░░░  40% │  │
│  │  Next due: 20 May   │  │
│  └─────────────────────┘  │
│                           │
│  Timeline View    [List]  │  <- Section header + view toggle
│  ─────────────────────    │
│                           │
│  |                        │  <- Vertical timeline line
│  |                        │
│  @  Read Ch. 1-3          │  <- @ = Completed node (filled)
│  |  20 Apr · Done         │
│  |  +10 XP earned         │
│  |                        │
│  @  Complete Quiz 1       │  <- Completed node
│  |  5 May · Done          │
│  |                        │
│  O  Read Ch. 4-6          │  <- O = Pending node (outlined)
│  |  Due: 20 May 2026      │
│  |  [Mark Complete]  [R]  │  <- [R] = Reminder bell
│  |                        │
│  O  Final Exam Prep       │  <- Future node
│  |  Due: 10 Jun 2026      │
│  |  [Mark Complete]  [R]  │
│  |                        │
│  O  Submit Portfolio      │  <- Future node
│     Due: 17 Jun 2026      │
│     [Mark Complete]  [R]  │
│                           │
│  ┌─────────────────────┐  │
│  │  + Add Note / Photo │  │  <- Evidence attachment
│  └─────────────────────┘  │
│                           │
└───────────────────────────┘
```

### Milestone Completion Modal (Bottom Sheet)

```
┌───────────────────────────┐
│  Complete Milestone?      │  <- Bottom sheet
│  ─────────────────────    │
│                           │
│  Read Chapters 4-6        │  <- Milestone name
│                           │
│  Add a note (optional)    │
│  ┌─────────────────────┐  │
│  │ Finished all reading│  │  <- TextInput
│  │ and took notes...   │  │
│  └─────────────────────┘  │
│                           │
│  Attach evidence          │
│  ┌──────┐ ┌──────┐        │
│  │[Cam] │ │[File]│        │  <- Camera / File picker
│  │Photo │ │ File │        │
│  └──────┘ └──────┘        │
│                           │
│  ┌─────────────────────┐  │
│  │  Confirm Complete   │  │  <- Primary action
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │       Cancel        │  │
│  └─────────────────────┘  │
└───────────────────────────┘
```

### UI Components

| Component                  | Library / Type                 | Notes                           |
| -------------------------- | ------------------------------ | ------------------------------- |
| `ScrollView`               | RN Core                        | Timeline scroll                 |
| `Animated.View` (timeline) | Reanimated 3                   | Line draw animation on mount    |
| `MilestoneNode`            | Custom                         | Circle + content per milestone  |
| `BottomSheet`              | @gorhom/bottom-sheet           | Completion modal                |
| `TextInput`                | RN Core                        | Note input                      |
| `TouchableOpacity`         | RN Core                        | Mark complete, reminder, attach |
| `ImagePicker`              | react-native-image-picker      | Evidence photo                  |
| `PushNotification`         | react-native-push-notification | Reminder scheduling             |
| `Animated.View` (progress) | Reanimated 3                   | Summary progress bar            |

### Navigation Flow

```
Goal Detail
    |
    +--> Milestone Tracker
              |
              +-- Mark Complete  -->  (stays on screen, updates state)
              |                       + triggers Destination Unlock if last
              +-- Reminder bell  -->  (inline date/time picker modal)
              +-- Back           -->  Goal Detail
```

### State Managed

```
Zustand (goalStore):
  - milestones: Milestone[]
  - completeMilestone(id: string, note?: string): void
  - addMilestoneNote(id: string, note: string): void

Zustand (destinationStore):
  - unlockSection(destinationId: string, sectionIndex: number): void

Local (component):
  - viewMode: 'timeline' | 'list'
  - selectedMilestone: Milestone | null
  - noteText: string
  - attachedEvidence: string[]
```

### Key Interactions & Animations

- **Timeline draw**: Line animates from top to current progress point on mount
- **Node completion**: Circle fills with green, checkmark draws in with path animation
- **Completion modal**: Slides up from bottom with `withSpring`
- **XP toast**: "+10 XP" badge animates in from top-right, floats up and fades
- **Confetti burst**: Small confetti burst on milestone completion (not full screen)
- **Reminder set**: Bell icon fills/highlights when reminder is active

### Special Notes

- Completing the last milestone auto-navigates to Destination Unlock screen
- Evidence photos stored locally in app documents directory
- Reminder notifications use local push notifications (no server required)
- Timeline view vs list view toggle persists to user preferences
- Overdue milestones highlighted in amber/red with "Overdue" badge

---

## 9. Destination Unlock

### Purpose

The hero feature of the app. Displays the destination image as a grid of tiles. Completed milestones progressively reveal tiles with a dramatic animation. Full unlock triggers confetti, XP reward, and a celebration modal. This screen is the primary motivational reward loop.

### ASCII Wireframe — Partial Unlock State

```
┌───────────────────────────┐
│  <-   Destination Unlock  │  <- Header
│       Eiffel Tower        │  <- Destination name
│                           │
│  ┌─────────────────────┐  │
│  │ 3 of 5 Revealed     │  │  <- Progress summary
│  │ ▓▓▓▓▓▓▓░░░░░  60%  │  │
│  └─────────────────────┘  │
│                           │
│  ┌─────────────────────┐  │
│  │                     │  │
│  │  ┌─────┬─────┬────┐ │  │  <- 3-column mosaic grid
│  │  │#####│#####│////│ │  │     ##### = revealed tile
│  │  │#####│#####│////│ │  │     ///// = locked tile (blurred)
│  │  ├─────┼─────┼────┤ │  │
│  │  │#####│/////│////│ │  │
│  │  │#####│/////│////│ │  │
│  │  ├─────┼─────┼────┤ │  │
│  │  │/////│/////│////│ │  │
│  │  │/////│/////│////│ │  │
│  │  └─────┴─────┴────┘ │  │
│  │                     │  │
│  │  Eiffel Tower       │  │  <- Image label overlay
│  │  Paris, France      │  │
│  └─────────────────────┘  │
│                           │
│  Milestone Progress       │  <- Section header
│  ─────────────────────    │
│  ┌─────────────────────┐  │
│  │ [v] Tile 1 · Read Ch1│  │  <- Completed milestone -> tile link
│  │ [v] Tile 2 · Quiz 1  │  │
│  │ [v] Tile 3 · Read Ch4│  │
│  │ [ ] Tile 4 · Quiz 2  │  │  <- Locked tile milestone
│  │ [ ] Tile 5 · Final   │  │
│  └─────────────────────┘  │
│                           │
│  ┌─────────────────────┐  │
│  │  Go to Milestones   │  │  <- CTA to continue progress
│  └─────────────────────┘  │
└───────────────────────────┘
```

### ASCII Wireframe — Tile Reveal Animation Sequence

```
Step 1: Locked tile (blurred)
  ┌──────────┐
  │ /  /  / │
  │  /  /   │
  │ /  /  / │
  └──────────┘

Step 2: Shimmer sweep across tile
  ┌──────────┐
  │ /  *  / │
  │  / * /  │
  │ /  *  / │
  └──────────┘

Step 3: Flip / scale animation (mid-point)
  ┌──────────┐
  │          │  <- Tile scales to 0 on X axis
  │          │
  │          │
  └──────────┘

Step 4: Revealed tile (full image section)
  ┌──────────┐
  │ ##  ##  #│
  │ #  ###  #│
  │ ##  ##  #│
  └──────────┘
```

### ASCII Wireframe — Full Unlock Celebration

```
┌───────────────────────────┐
│ *  *  *  *  *  *  *  *   │  <- Confetti cannon (top)
│   *   *   *   *   *   *  │
│                           │
│  ┌─────────────────────┐  │
│  │#####################│  │  <- Full destination image revealed
│  │#####################│  │     No blur, full quality
│  │#####################│  │
│  │#####################│  │
│  │#####################│  │
│  └─────────────────────┘  │
│                           │
│    Destination Unlocked!  │  <- Celebration title (animated scale)
│    Eiffel Tower           │
│                           │
│    +500 XP Earned!        │  <- XP reward (large, gold color)
│                           │
│  ┌─────────────────────┐  │
│  │  Share Achievement  │  │  <- Share button
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │  Choose Next Goal   │  │  <- Secondary CTA
│  └─────────────────────┘  │
│                           │
│ *  *  *  *  *  *  *  *   │  <- Confetti cannon (bottom)
└───────────────────────────┘
```

### UI Components

| Component                   | Library / Type               | Notes                                 |
| --------------------------- | ---------------------------- | ------------------------------------- |
| `View` (mosaic grid)        | RN Core                      | CSS Grid-equivalent using Flexbox     |
| `TileCell`                  | Custom                       | Individual tile with reveal animation |
| `BlurView`                  | @react-native-community/blur | Locked tile blur overlay              |
| `Animated.View` (flip)      | Reanimated 3                 | 3D card flip on reveal                |
| `ConfettiCannon`            | react-native-confetti-cannon | Full unlock celebration               |
| `LottieView`                | lottie-react-native          | Shimmer + sparkle effects             |
| `Modal`                     | RN Core                      | Celebration overlay                   |
| `TouchableOpacity`          | RN Core                      | Share, Next Goal buttons              |
| `FlatList` (milestone list) | RN Core                      | Milestone-to-tile mapping             |
| `Share`                     | RN Core                      | Native share sheet                    |

### Navigation Flow

```
Goal Detail / Milestone Tracker (last milestone complete)
    |
    +--> Destination Unlock
              |
              +-- Go to Milestones  -->  Milestone Tracker
              +-- Share Achievement -->  Native share sheet
              +-- Choose Next Goal  -->  Goal Creation
              +-- Back              -->  Goal Detail
```

### State Managed

```
Zustand (destinationStore):
  - destination: Destination
  - unlockedSections: number[]
  - fullyUnlocked: boolean
  - unlockSection(index: number): void
  - setFullyUnlocked(id: string): void

Zustand (userStore):
  - addXP(amount: number): void  (called with +500 on full unlock)

Local (component):
  - revealingTileIndex: number | null
  - showCelebration: boolean
  - animationQueue: number[]
```

### Key Interactions & Animations

- **Tile reveal**: 3D flip using `rotateY` from 0 to 90deg (blur side) then 90 to 0deg (image side)
- **Shimmer**: `withRepeat` linear gradient sweep across locked tiles
- **Confetti**: `ConfettiCannon` fires from top-center on full unlock, 200 particles
- **Celebration modal**: Scale from 0.5 to 1.0 with `withSpring`, backdrop blur
- **XP counter**: Counts up from 0 to 500 with `withTiming` over 1.5s
- **Tile tap**: Locked tiles show tooltip "Complete milestone X to unlock"

### Special Notes

- Tile grid layout adapts to destination's `totalSections` (4, 5, 6, 7, or 8 tiles)
- Grid columns: 2 cols for 4 tiles, 3 cols for 5-6, 3-4 cols for 7-8
- Reveal animation queued if multiple milestones completed offline (plays sequentially)
- Full unlock grants: +500 XP, Destination badge, shareable achievement card
- Image assets stored locally (bundled) for offline access; high-res version downloaded on unlock

---

## 10. Rewards & Badges

### Purpose
Displays all earned and locked badges, XP history, level progression, and unlocked destinations. Serves as the achievement showcase and motivational reference for the student.

### ASCII Wireframe

```
┌───────────────────────────┐
│  <-   Rewards & Badges    │  <- Header
│                           │
│  ┌─────────────────────┐  │
│  │  Level 3 · Achiever │  │  <- Level card
│  │  ▓▓▓▓▓▓▓▓░░░░░░░░  │  │
│  │  620 / 1000 XP      │  │
│  │  380 XP to Champion │  │  <- Next level label
│  └─────────────────────┘  │
│                           │
│  Level Milestones         │  <- Section header
│  ─────────────────────    │
│  [Beginner] [Explorer] [Achiever*] [Champion] [Legend]
│      0         201        501        1001      2000+  │
│                           │
│  Badges Earned (12/24)    │  <- Section header + count
│  ─────────────────────    │
│                           │
│  ┌────┐ ┌────┐ ┌────┐    │
│  │ ** │ │ ** │ │ ** │    │  <- Earned badges (row 1)
│  │7Day│ │Goal│ │Fast│    │     ** = badge icon (SVG)
│  │Str │ │Mstr│ │Fin │    │
│  └────┘ └────┘ └────┘    │
│  ┌────┐ ┌────┐ ┌────┐    │
│  │ ** │ │ ** │ │ [?]│    │  <- [?] = locked badge (greyed)
│  │Dest│ │Math│ │????│    │
│  │Unlk│ │Wiz │ │????│    │
│  └────┘ └────┘ └────┘    │
│                           │
│  Locked Badges            │  <- Section header
│  ─────────────────────    │
│  ┌────┐ ┌────┐ ┌────┐    │
│  │[?] │ │[?] │ │[?] │    │  <- Locked badges (blurred)
│  │????│ │????│ │????│    │
│  └────┘ └────┘ └────┘    │
│                           │
│  Destinations Unlocked    │  <- Section header
│  ─────────────────────    │
│  ┌──────────────────────┐ │
│  │ [##] Eiffel Tower    │ │  <- Unlocked destination thumbnail
│  │       Unlocked 5 May │ │
│  └──────────────────────┘ │
│  ┌──────────────────────┐ │
│  │ [//] Secret Garden   │ │  <- Locked destination (blurred)
│  │       Locked         │ │
│  └──────────────────────┘ │
│                           │
└───────────────────────────┘
```

### Badge Detail Modal

```
┌───────────────────────────┐
│  ┌─────────────────────┐  │  <- Bottom sheet
│  │                     │  │
│  │       [ ** ]        │  │  <- Large badge icon
│  │   7-Day Streak      │  │  <- Badge name
│  │                     │  │
│  │  Maintained a 7-day │  │  <- Description
│  │  study streak.      │  │
│  │                     │  │
│  │  Earned: 5 May 2026 │  │  <- Earned date
│  │  Rarity: Uncommon   │  │  <- Rarity tier
│  │                     │  │
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │       Share         │  │
│  └─────────────────────┘  │
└───────────────────────────┘
```

### UI Components

| Component | Library / Type | Notes |
|---|---|---|
| `ScrollView` | RN Core | Full-screen scroll |
| `Animated.View` (XP bar) | Reanimated 3 | Level progress bar |
| `FlatList` (badges) | RN Core | 3-column badge grid |
| `BadgeCell` | Custom | Individual badge with earned/locked state |
| `BlurView` | @react-native-community/blur | Locked badge blur |
| `BottomSheet` | @gorhom/bottom-sheet | Badge detail modal |
| `LottieView` | lottie-react-native | Badge earn animation |
| `TouchableOpacity` | RN Core | Badge tap, share |
| `Text` | RN Core | All labels |

### Navigation Flow

```
Home Dashboard (streak badge) / Profile Screen / Bottom Tab
    |
    +--> Rewards & Badges
              |
              +-- Badge tap     -->  Badge Detail (bottom sheet)
              +-- Destination   -->  Destination Unlock (view mode)
              +-- Share         -->  Native share sheet
              +-- Back          -->  Previous screen
```

### State Managed

```
Zustand (userStore):
  - user: User (xp, level)
  - badges: Badge[]

Zustand (destinationStore):
  - destinations: Destination[]

Local (component):
  - selectedBadge: Badge | null
  - activeTab: 'badges' | 'destinations' | 'xpHistory'
```

### Key Interactions & Animations

- **Badge tap**: Bottom sheet slides up, badge icon animates with bounce
- **Locked badge**: Tap shows "How to earn" tooltip
- **Level bar**: Fills with `withTiming` on mount, glows at current level marker
- **New badge**: If navigated here after earning, badge pulses with Lottie sparkle
- **Destination thumbnail**: Tap navigates to Destination Unlock in view-only mode

### Special Notes

- Badge categories: Streak (7d, 30d, 100d), Goal (1st, 5th, 10th), Speed (fast finish), Destination (each unlock), Subject (per category mastery)
- Total badges: 24 across all categories
- XP history tab shows last 30 XP events with timestamps
- Rarity tiers: Common, Uncommon, Rare, Legendary

---

## 11. Progress Charts

### Purpose
Visual analytics screen showing goal completion rates, XP earned over time, milestone velocity, subject distribution, and weekly/monthly study patterns. Uses Victory Native for all chart rendering.

### ASCII Wireframe

```
┌───────────────────────────┐
│  <-   Progress Charts     │  <- Header
│                           │
│  ┌──────────┬────────────┐│
│  │  Weekly  │  Monthly   ││  <- Time range toggle
│  └──────────┴────────────┘│
│                           │
│  XP Earned Over Time      │  <- Section header
│  ─────────────────────    │
│  ┌─────────────────────┐  │
│  │ 500|                │  │
│  │    |    *           │  │  <- Line chart (Victory Native)
│  │ 250|  *   *    *    │  │     X = days, Y = XP
│  │    | *       *      │  │
│  │   0+──────────────  │  │
│  │    M  T  W  T  F    │  │
│  └─────────────────────┘  │
│                           │
│  Goal Completion Rate     │  <- Section header
│  ─────────────────────    │
│  ┌─────────────────────┐  │
│  │      [  Donut  ]    │  │  <- Donut chart
│  │    Complete: 60%    │  │
│  │    In Progress: 30% │  │
│  │    Not Started: 10% │  │
│  └─────────────────────┘  │
│                           │
│  Subject Distribution     │  <- Section header
│  ─────────────────────    │
│  ┌─────────────────────┐  │
│  │ Math    ▓▓▓▓▓▓  45% │  │  <- Horizontal bar chart
│  │ Science ▓▓▓▓    35% │  │
│  │ English ▓▓      20% │  │
│  └─────────────────────┘  │
│                           │
│  Milestone Velocity       │  <- Section header
│  ─────────────────────    │
│  ┌─────────────────────┐  │
│  │  |  *               │  │  <- Bar chart: milestones per week
│  │  | ***  *           │  │
│  │  |***** ***  *      │  │
│  │  +──────────────    │  │
│  │  W1  W2  W3  W4     │  │
│  └─────────────────────┘  │
│                           │
│  Best Study Day: Tuesday  │  <- Insight card
│  Avg. XP/day: 87          │
│                           │
└───────────────────────────┘
```

### UI Components

| Component | Library / Type | Notes |
|---|---|---|
| `ScrollView` | RN Core | Scrollable charts |
| `VictoryLine` | victory-native | XP over time line chart |
| `VictoryPie` | victory-native | Goal completion donut chart |
| `VictoryBar` | victory-native | Subject distribution + velocity |
| `VictoryAxis` | victory-native | Chart axes |
| `VictoryChart` | victory-native | Chart container |
| `Animated.View` | Reanimated 3 | Chart entrance animations |
| `TouchableOpacity` (toggle) | RN Core | Weekly / Monthly switch |
| `InsightCard` | Custom | Summary stat cards |

### Navigation Flow

```
Home Dashboard / Goal Detail / Bottom Tab (Stats)
    |
    +--> Progress Charts
              |
              +-- Goal segment tap  -->  Goal Detail
              +-- Back              -->  Previous screen
```

### State Managed

```
Zustand (goalStore):
  - goals: Goal[]
  - milestones: Milestone[]

Zustand (userStore):
  - xpHistory: XPEvent[]

Local (component):
  - timeRange: 'weekly' | 'monthly'
  - chartData: computed from goals + milestones
  - selectedSegment: string | null
```

### Key Interactions & Animations

- **Chart entrance**: Each chart animates in sequentially with `withDelay` + `withTiming`
- **Line chart**: Path draws from left to right using SVG stroke-dashoffset animation
- **Donut chart**: Segments animate from 0 to final angle on mount
- **Bar chart**: Bars grow from bottom with `withSpring`
- **Time range toggle**: Charts re-render with new data, smooth transition
- **Tap on chart segment**: Highlights segment, shows tooltip with detail

### Special Notes

- Charts computed client-side from SQLite data (no server required)
- Empty state: placeholder chart with "No data yet" message
- Victory Native charts require `react-native-svg` as peer dependency
- Data aggregation: XP grouped by day/week, milestones grouped by week
- Export chart as image: react-native-view-shot for sharing

---

## 12. Streak Calendar

### Purpose
Visual calendar showing daily check-in history, streak count, and study activity heatmap. Motivates consistent daily engagement by making streaks visually satisfying.

### ASCII Wireframe

```
┌───────────────────────────┐
│  <-   Streak Calendar     │  <- Header
│                           │
│  ┌─────────────────────┐  │
│  │   [Fire] 7 Days     │  │  <- Current streak hero card
│  │   Current Streak    │  │
│  │                     │  │
│  │  Best: 14 days      │  │  <- Personal best
│  │  Total: 42 days     │  │  <- All-time check-ins
│  └─────────────────────┘  │
│                           │
│  April 2026               │  <- Month header + nav arrows
│  <                      > │
│  ─────────────────────    │
│  Mo Tu We Th Fr Sa Su     │  <- Day headers
│                           │
│        1  2  3  4  5      │
│   [G] [G] [G] [G] [G]     │  <- [G] = green (checked in)
│                           │
│   6   7   8   9  10 11 12 │
│  [G] [G] [G] [G] [G] [ ][ ]│  <- [ ] = missed day
│                           │
│  13  14  15  16  17 18 19 │
│  [G] [G] [G] [G] [T] [ ][ ]│  <- [T] = today (highlighted)
│                           │
│  20  21  22  23  24 25 26 │
│  [ ] [ ] [ ] [ ] [ ] [ ][ ]│
│                           │
│  27  28  29  30           │
│  [ ] [ ] [ ] [ ]          │
│                           │
│  ─────────────────────    │
│  Activity Heatmap         │  <- Section header
│  ─────────────────────    │
│  ┌─────────────────────┐  │
│  │ Jan ▓▓░▓▓▓░░▓▓▓▓░░ │  │  <- GitHub-style heatmap
│  │ Feb ▓▓▓▓░░▓▓▓▓▓▓░░ │  │     Darker = more activity
│  │ Mar ░░▓▓▓▓▓▓░░▓▓▓▓ │  │
│  │ Apr ▓▓▓▓▓▓▓▓▓░░░░░ │  │
│  └─────────────────────┘  │
│                           │
│  ┌─────────────────────┐  │
│  │  Check In Today!    │  │  <- CTA if not checked in today
│  └─────────────────────┘  │
└───────────────────────────┘
```

### UI Components

| Component | Library / Type | Notes |
|---|---|---|
| `ScrollView` | RN Core | Full-screen scroll |
| `CalendarList` | react-native-calendars | Monthly calendar with custom day rendering |
| `Animated.View` (streak card) | Reanimated 3 | Streak count bounce animation |
| `LottieView` | lottie-react-native | Fire animation for active streak |
| `HeatmapGrid` | Custom | Activity heatmap using SVG |
| `TouchableOpacity` | RN Core | Month navigation, check-in CTA |
| `Text` | RN Core | All labels |

### Navigation Flow

```
Home Dashboard (streak badge) / Daily Check-in
    |
    +--> Streak Calendar
              |
              +-- Check In Today  -->  Daily Check-in Screen
              +-- Day tap         -->  (tooltip: activity on that day)
              +-- Back            -->  Previous screen
```

### State Managed

```
Zustand (userStore):
  - user: User (streak, lastActiveDate)
  - checkInHistory: string[]  (ISO date strings)

Local (component):
  - currentMonth: Date
  - markedDates: object (react-native-calendars format)
  - heatmapData: { date: string, count: number }[]
```

### Key Interactions & Animations

- **Streak card**: Fire Lottie animation plays continuously for active streak
- **Calendar day**: Checked-in days rendered with green circle background
- **Streak break**: Missed day shown with subtle red indicator
- **Month navigation**: Slide transition between months
- **Heatmap**: Cells fade in with staggered `withDelay` on mount
- **Check-in CTA**: Pulses with `withRepeat` + `withSequence` if not checked in

### Special Notes

- Calendar marks computed from `checkInHistory` array on mount
- Streak calculated server-side and cached locally
- 7-day streak bonus: +100 XP (shown as toast when milestone hit)
- Heatmap shows last 16 weeks of activity
- react-native-calendars `markedDates` prop updated reactively

---

## 13. Leaderboard

### Purpose
Social comparison screen showing XP rankings among friends or global users. Motivates competitive engagement. Includes weekly and all-time leaderboards with the current user's rank always visible.

### ASCII Wireframe

```
┌───────────────────────────┐
│  <-   Leaderboard         │  <- Header
│                           │
│  ┌──────────┬────────────┐│
│  │  Weekly  │  All Time  ││  <- Tab toggle
│  └──────────┴────────────┘│
│                           │
│  Top 3 This Week          │  <- Section header
│  ─────────────────────    │
│                           │
│         ┌────┐            │
│         │ A  │            │  <- 1st place (center, largest)
│         │ #1 │            │     Avatar + rank badge
│         │Alex│            │
│         │1240│            │     XP count
│         └────┘            │
│   ┌────┐       ┌────┐     │
│   │ B  │       │ C  │     │  <- 2nd and 3rd place (flanking)
│   │ #2 │       │ #3 │     │
│   │Beth│       │Carl│     │
│   │980 │       │870 │     │
│   └────┘       └────┘     │
│                           │
│  Full Rankings            │  <- Section header
│  ─────────────────────    │
│  ┌─────────────────────┐  │
│  │ #4  [D] Dave   820  │  │  <- Rank row
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ #5  [E] Emma   750  │  │
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ #6  [F] Frank  690  │  │
│  └─────────────────────┘  │
│                           │
│  ─────────────────────    │
│  ┌─────────────────────┐  │  <- Current user row (sticky)
│  │ #8  [J] Jane   620  │  │     Always visible at bottom
│  │      (You)          │  │
│  └─────────────────────┘  │
│                           │
└───────────────────────────┘
```

### UI Components

| Component | Library / Type | Notes |
|---|---|---|
| `FlatList` | RN Core | Rankings list with sticky header |
| `Animated.View` (podium) | Reanimated 3 | Podium rise animation on mount |
| `AvatarBadge` | Custom | User avatar with rank number overlay |
| `TouchableOpacity` (tab) | RN Core | Weekly / All Time toggle |
| `View` (sticky footer) | RN Core | Current user rank always visible |
| `Text` | RN Core | All rank/XP labels |
| `ActivityIndicator` | RN Core | Loading state while fetching |

### Navigation Flow

```
Home Dashboard / Bottom Tab
    |
    +--> Leaderboard
              |
              +-- User row tap  -->  (view-only profile modal)
              +-- Back          -->  Previous screen
```

### State Managed

```
Zustand (leaderboardStore):
  - weeklyRankings: LeaderboardEntry[]
  - allTimeRankings: LeaderboardEntry[]
  - currentUserRank: number
  - fetchLeaderboard(type: 'weekly' | 'allTime'): void

Local (component):
  - activeTab: 'weekly' | 'allTime'
  - isLoading: boolean
```

### Key Interactions & Animations

- **Podium**: Top 3 rise from bottom with staggered `withDelay` + `withSpring`
- **Rank rows**: Fade in sequentially with `withDelay` (20ms stagger)
- **Tab switch**: Rankings list crossfades with `withTiming` opacity
- **Current user row**: Highlighted with accent background, always pinned to bottom
- **Pull-to-refresh**: Refetches leaderboard data from Firestore
- **Rank change**: Up/down arrow indicator with color (green up, red down)

### Special Notes

- Leaderboard data fetched from Firestore (requires internet)
- Offline fallback: shows last cached rankings with "Last updated X ago" label
- Weekly leaderboard resets every Monday at 00:00 UTC
- Friends-only filter: future enhancement (requires social graph)
- Anonymous users shown as "Student #N" if privacy mode enabled

---

## 14. Daily Check-in

### Purpose
Quick daily engagement screen. Students confirm their study activity for the day, optionally log what they studied, and receive XP + streak rewards. Designed to be completed in under 30 seconds.

### ASCII Wireframe

```
┌───────────────────────────┐
│  <-   Daily Check-in      │  <- Header
│                           │
│  ┌─────────────────────┐  │
│  │  [Lottie: Sun/Star] │  │  <- Celebratory Lottie animation
│  │                     │  │
│  │  Good morning!      │  │  <- Personalized greeting
│  │  Ready to study?    │  │
│  └─────────────────────┘  │
│                           │
│  Today's Focus            │  <- Section header
│  ─────────────────────    │
│                           │
│  What did you study?      │  <- Optional log prompt
│  ┌─────────────────────┐  │
│  │ [ ] Mathematics     │  │  <- Subject checkboxes
│  │ [ ] Science         │  │     (pre-populated from active goals)
│  │ [ ] English         │  │
│  │ [ ] Other...        │  │
│  └─────────────────────┘  │
│                           │
│  How long did you study?  │  <- Duration picker
│  ┌──────┐ ┌──────┐ ┌────┐ │
│  │ 15m  │ │ 30m  │ │ 1h │ │  <- Quick select buttons
│  └──────┘ └──────┘ └────┘ │
│  ┌──────┐ ┌──────┐        │
│  │  2h  │ │ 2h+  │        │
│  └──────┘ └──────┘        │
│                           │
│  Today's Reward           │  <- Section header
│  ─────────────────────    │
│  ┌─────────────────────┐  │
│  │  +5 XP Check-in     │  │  <- Base reward
│  │  +100 XP 7-Day Bonus│  │  <- Streak bonus (if applicable)
│  │  Total: +105 XP     │  │
│  └─────────────────────┘  │
│                           │
│  ┌─────────────────────┐  │
│  │   Check In Now!     │  │  <- Primary CTA
│  └─────────────────────┘  │
│                           │
│  Already checked in today │  <- State: if already done
│  Come back tomorrow!      │
│                           │
└───────────────────────────┘
```

### Post Check-in Celebration

```
┌───────────────────────────┐
│                           │
│  [Lottie: Stars/Confetti] │  <- Celebration animation
│                           │
│    Check-in Complete!     │  <- Success title
│                           │
│    +5 XP earned           │  <- XP reward
│    7-day streak!          │  <- Streak milestone (if hit)
│                           │
│  ┌─────────────────────┐  │
│  │  View My Streak     │  │  <- Link to Streak Calendar
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │  Back to Dashboard  │  │
│  └─────────────────────┘  │
└───────────────────────────┘
```

### UI Components

| Component | Library / Type | Notes |
|---|---|---|
| `ScrollView` | RN Core | Scrollable form |
| `LottieView` | lottie-react-native | Greeting + celebration animations |
| `TouchableOpacity` (checkbox) | RN Core | Subject selection |
| `TouchableOpacity` (duration) | RN Core | Duration quick-select |
| `Animated.View` (reward card) | Reanimated 3 | Reward reveal animation |
| `ConfettiCannon` | react-native-confetti-cannon | Post check-in celebration |
| `TouchableOpacity` (CTA) | RN Core | Check In button |
| `Text` | RN Core | All labels |

### Navigation Flow

```
Home Dashboard / Streak Calendar / Push Notification tap
    |
    +--> Daily Check-in
              |
              +-- Check In Now    -->  (celebration state, same screen)
              +-- View My Streak  -->  Streak Calendar
              +-- Back to Dashboard --> Home Dashboard
```

### State Managed

```
Zustand (userStore):
  - user: User (streak, lastActiveDate, xp)
  - checkIn(): void  (updates streak, adds XP, records date)

Local (component):
  - selectedSubjects: string[]
  - studyDuration: number (minutes)
  - hasCheckedInToday: boolean
  - showCelebration: boolean
  - xpEarned: number
```

### Key Interactions & Animations

- **Greeting Lottie**: Plays on mount (sun rise or star burst depending on time)
- **Subject checkbox**: Tap toggles with spring scale animation
- **Duration button**: Selected button fills with accent color via `withTiming`
- **Reward card**: Slides up from bottom with `withSpring` when subjects selected
- **Check-in button**: Disabled until at least one subject selected
- **Celebration**: Confetti fires, XP counter animates up, streak badge bounces
- **Streak milestone**: If 7/30/100 day streak hit, special Lottie plays

### Special Notes

- Check-in resets at midnight local time (not UTC)
- Streak broken if no check-in for 24+ hours (grace period: 2 hours)
- Push notification sent at 8pm if not checked in (configurable in Settings)
- Study duration logged to SQLite for Progress Charts analytics
- Already-checked-in state shows motivational message, no double XP possible

---

## 15. Subject / Category Manager

### Purpose
Allows students to create, edit, reorder, and delete study subjects/categories. Each subject has a color and icon. Subjects are used to tag goals and filter progress data.

### ASCII Wireframe

```
┌───────────────────────────┐
│  <-   Subjects            │  <- Header
│                      [+]  │  <- Add new subject button
│                           │
│  Your Subjects            │  <- Section header
│  ─────────────────────    │
│                           │
│  ┌─────────────────────┐  │
│  │ [=] [M] Mathematics │  │  <- Subject row
│  │         5 goals     │  │     [=] drag handle, [M] color icon
│  │                 [>] │  │     [>] edit arrow
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ [=] [S] Science     │  │
│  │         3 goals     │  │
│  │                 [>] │  │
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ [=] [E] English     │  │
│  │         2 goals     │  │
│  │                 [>] │  │
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ [=] [H] History     │  │
│  │         1 goal      │  │
│  │                 [>] │  │
│  └─────────────────────┘  │
│                           │
│  Long-press to reorder    │  <- Hint text
│  Swipe left to delete     │
│                           │
│  Suggested Subjects       │  <- Section header
│  ─────────────────────    │
│  ┌────────┐ ┌──────────┐  │
│  │[+] Art │ │[+] Music │  │  <- Quick-add chips
│  └────────┘ └──────────┘  │
│  ┌────────┐ ┌──────────┐  │
│  │[+] PE  │ │[+] Tech  │  │
│  └────────┘ └──────────┘  │
│                           │
└───────────────────────────┘
```

### Add / Edit Subject Modal

```
┌───────────────────────────┐
│  Add Subject              │  <- Bottom sheet
│  ─────────────────────    │
│                           │
│  Subject Name             │
│  ┌─────────────────────┐  │
│  │ e.g. Mathematics    │  │  <- TextInput
│  └─────────────────────┘  │
│                           │
│  Choose Color             │
│  ┌──┐ ┌──┐ ┌──┐ ┌──┐    │
│  │  │ │  │ │  │ │  │    │  <- Color swatches (8 colors)
│  └──┘ └──┘ └──┘ └──┘    │
│  ┌──┐ ┌──┐ ┌──┐ ┌──┐    │
│  │  │ │  │ │  │ │  │    │
│  └──┘ └──┘ └──┘ └──┘    │
│                           │
│  Choose Icon              │
│  ┌──┐ ┌──┐ ┌──┐ ┌──┐    │
│  │Bk│ │Sc│ │Ar│ │Mu│    │  <- Icon options (SVG)
│  └──┘ └──┘ └──┘ └──┘    │
│                           │
│  ┌─────────────────────┐  │
│  │       Save          │  │
│  └─────────────────────┘  │
└───────────────────────────┘
```

### UI Components

| Component | Library / Type | Notes |
|---|---|---|
| `DraggableFlatList` | react-native-draggable-flatlist | Reorderable subject list |
| `Swipeable` | react-native-gesture-handler | Swipe-to-delete |
| `BottomSheet` | @gorhom/bottom-sheet | Add/edit modal |
| `TextInput` | RN Core | Subject name |
| `TouchableOpacity` (color) | RN Core | Color swatch selection |
| `TouchableOpacity` (icon) | RN Core | Icon selection |
| `TouchableOpacity` (chip) | RN Core | Quick-add suggested subjects |
| `Text` | RN Core | All labels |

### Navigation Flow

```
Settings / Profile Setup / Goal Creation
    |
    +--> Subject / Category Manager
              |
              +-- Edit subject  -->  (bottom sheet, same screen)
              +-- Back          -->  Previous screen
```

### State Managed

```
Zustand (categoryStore):
  - categories: Category[]
  - addCategory(cat: Category): void
  - updateCategory(id: string, data: Partial<Category>): void
  - deleteCategory(id: string): void
  - reorderCategories(newOrder: string[]): void

Local (component):
  - isModalOpen: boolean
  - editingCategory: Category | null
  - newName: string
  - newColor: string
  - newIcon: string
```

### Key Interactions & Animations

- **Drag reorder**: Long-press activates drag, haptic feedback on lift and drop
- **Swipe delete**: Left swipe reveals red delete button with `withSpring`
- **Delete confirmation**: Alert dialog before permanent deletion
- **Color selection**: Selected swatch scales up with `withSpring`
- **Save**: Row animates in at top of list with `withSpring` on add
- **Quick-add chip**: Tap adds subject immediately with default color/icon

### Special Notes

- Cannot delete a subject that has active goals (shows warning)
- Maximum 12 custom subjects
- Subject order persisted to SQLite and synced to Firestore
- Color palette: 8 predefined accessible colors (WCAG AA contrast compliant)
- Default subjects pre-loaded on first launch: Math, Science, English, History

---

## 16. Notifications & Reminders

### Purpose
Manages all push notification settings. Students can configure milestone reminders, daily check-in reminders, streak alerts, and goal deadline warnings. Shows notification history.

### ASCII Wireframe

```
┌───────────────────────────┐
│  <-   Notifications       │  <- Header
│                           │
│  Global Notifications     │  <- Section header
│  ─────────────────────    │
│  ┌─────────────────────┐  │
│  │ Enable Notifications│  │  <- Master toggle
│  │                 [ON]│  │     Disables all if off
│  └─────────────────────┘  │
│                           │
│  Reminder Types           │  <- Section header
│  ─────────────────────    │
│  ┌─────────────────────┐  │
│  │ Daily Check-in      │  │  <- Toggle row
│  │ Remind me to check  │  │
│  │ in every day        │  │
│  │ Time: 8:00 PM   [ON]│  │  <- Time picker + toggle
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ Milestone Reminders │  │
│  │ Alert before due    │  │
│  │ date               │  │
│  │ 1 day before   [ON]│  │  <- Lead time + toggle
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ Streak Alerts       │  │
│  │ Warn if streak at   │  │
│  │ risk               │  │
│  │                [ON]│  │
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ Goal Deadlines      │  │
│  │ Alert 3 days before │  │
│  │ goal end date       │  │
│  │                [ON]│  │
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ Weekly Summary      │  │
│  │ Sunday progress     │  │
│  │ report             │  │
│  │                [OFF]│  │
│  └─────────────────────┘  │
│                           │
│  Recent Notifications     │  <- Section header
│  ─────────────────────    │
│  ┌─────────────────────┐  │
│  │ Milestone due tmrw  │  │  <- Notification history item
│  │ Read Ch. 4-6        │  │
│  │ 2 hours ago         │  │
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ 7-day streak!       │  │
│  │ Keep it up, Jane!   │  │
│  │ Yesterday           │  │
│  └─────────────────────┘  │
│                           │
└───────────────────────────┘
```

### UI Components

| Component | Library / Type | Notes |
|---|---|---|
| `ScrollView` | RN Core | Scrollable settings |
| `Switch` | RN Core | Toggle for each notification type |
| `TouchableOpacity` (time) | RN Core | Opens time picker |
| `DateTimePicker` | @react-native-community/datetimepicker | Time selection (mode='time') |
| `FlatList` (history) | RN Core | Recent notification list |
| `Text` | RN Core | All labels |
| `Animated.View` | Reanimated 3 | Toggle state transitions |

### Navigation Flow

```
Home Dashboard (bell icon) / Settings
    |
    +--> Notifications & Reminders
              |
              +-- Notification tap  -->  Relevant screen (milestone/goal/streak)
              +-- Back              -->  Previous screen
```

### State Managed

```
Zustand (notificationStore):
  - globalEnabled: boolean
  - dailyCheckInEnabled: boolean
  - dailyCheckInTime: string (HH:MM)
  - milestoneRemindersEnabled: boolean
  - milestoneLeadDays: number
  - streakAlertsEnabled: boolean
  - goalDeadlinesEnabled: boolean
  - weeklySummaryEnabled: boolean
  - notificationHistory: NotificationRecord[]
  - updateSettings(settings: Partial<NotificationSettings>): void

Side Effects:
  - react-native-push-notification schedule/cancel calls
  - AsyncStorage persistence of settings
```

### Key Interactions & Animations

- **Master toggle off**: All sub-toggles dim with `withTiming` opacity 1 to 0.4
- **Toggle switch**: Native Switch component with platform-appropriate animation
- **Time picker**: Opens native time picker sheet on tap
- **Lead time**: Tap opens action sheet with options (1 day, 2 days, 3 days, 1 week)
- **Notification history item**: Tap navigates to relevant screen

### Special Notes

- Requires `react-native-push-notification` + `@react-native-community/push-notification-ios`
- Android: requires notification channel setup in `MainApplication.java`
- iOS: requires permission request on first enable
- Notification scheduling uses local notifications (no server push required for basic features)
- Firebase Cloud Messaging used for server-triggered notifications (streak breaks, leaderboard changes)

---

## 17. Settings

### Purpose
App-wide configuration screen. Covers account management, appearance (theme, font size), data management (export, sync, clear), privacy, and app information.

### ASCII Wireframe

```
┌───────────────────────────┐
│  <-   Settings            │  <- Header
│                           │
│  Account                  │  <- Section header
│  ─────────────────────    │
│  ┌─────────────────────┐  │
│  │ [Av] Jane Smith     │  │  <- Account row (avatar + name)
│  │      jane@email.com │  │
│  │                 [>] │  │  <- Navigates to Profile Screen
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ Change Password     │  │  <- Settings row
│  │                 [>] │  │
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ Manage Subjects     │  │
│  │                 [>] │  │
│  └─────────────────────┘  │
│                           │
│  Appearance               │  <- Section header
│  ─────────────────────    │
│  ┌─────────────────────┐  │
│  │ Theme               │  │
│  │ Dark Mode       [ON]│  │  <- Theme toggle
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ Font Size           │  │
│  │ [S]  [M*]  [L]      │  │  <- Font size selector (* = active)
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ Accent Color        │  │
│  │ [o][o][o][o][o]     │  │  <- Color picker dots
│  └─────────────────────┘  │
│                           │
│  Data & Sync              │  <- Section header
│  ─────────────────────    │
│  ┌─────────────────────┐  │
│  │ Sync with Cloud     │  │
│  │                 [ON]│  │  <- Firestore sync toggle
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ Export My Data      │  │
│  │                 [>] │  │  <- Export to JSON/CSV
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ Clear All Data      │  │  <- Destructive action (red text)
│  └─────────────────────┘  │
│                           │
│  Privacy                  │  <- Section header
│  ─────────────────────    │
│  ┌─────────────────────┐  │
│  │ Show on Leaderboard │  │
│  │                 [ON]│  │
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ Analytics           │  │
│  │                 [ON]│  │
│  └─────────────────────┘  │
│                           │
│  About                    │  <- Section header
│  ─────────────────────    │
│  ┌─────────────────────┐  │
│  │ Version: 1.0.0      │  │
│  │ Build: 100          │  │
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ Privacy Policy      │  │
│  │                 [>] │  │
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ Terms of Service    │  │
│  │                 [>] │  │
│  └─────────────────────┘  │
│                           │
│  ┌─────────────────────┐  │
│  │      Log Out        │  │  <- Destructive (red, outlined)
│  └─────────────────────┘  │
│                           │
└───────────────────────────┘
```

### UI Components

| Component | Library / Type | Notes |
|---|---|---|
| `ScrollView` | RN Core | Full-screen scroll |
| `Switch` | RN Core | Toggle settings |
| `TouchableOpacity` (rows) | RN Core | Navigation rows |
| `TouchableOpacity` (color) | RN Core | Accent color dots |
| `TouchableOpacity` (font) | RN Core | Font size selector |
| `Alert` | RN Core | Destructive action confirmations |
| `Text` | RN Core | All labels |
| `Linking` | RN Core | Privacy Policy / Terms URLs |

### Navigation Flow

```
Profile Screen / Bottom Tab
    |
    +--> Settings
              |
              +-- Account row       -->  Profile Screen
              +-- Change Password   -->  (modal: password change form)
              +-- Manage Subjects   -->  Subject / Category Manager
              +-- Export Data       -->  (share sheet with JSON file)
              +-- Privacy Policy    -->  (in-app WebView)
              +-- Terms of Service  -->  (in-app WebView)
              +-- Log Out           -->  Login / Register (clears state)
              +-- Back              -->  Previous screen
```

### State Managed

```
Zustand (settingsStore):
  - theme: 'light' | 'dark' | 'system'
  - fontSize: 'small' | 'medium' | 'large'
  - accentColor: string
  - cloudSyncEnabled: boolean
  - showOnLeaderboard: boolean
  - analyticsEnabled: boolean
  - updateSetting(key: string, value: any): void

Zustand (authStore):
  - logout(): void
```

### Key Interactions & Animations

- **Theme toggle**: App-wide theme switches instantly via ThemeContext
- **Font size**: Preview updates immediately in settings screen
- **Accent color**: App accent color updates globally on selection
- **Clear All Data**: Double confirmation (Alert + type "DELETE" to confirm)
- **Log Out**: Confirmation alert, then clears Zustand + AsyncStorage + navigates to Login
- **Export**: Generates JSON file, opens native share sheet

### Special Notes

- Theme stored in AsyncStorage and applied before first render (no flash)
- Cloud sync toggle: disabling stops Firestore writes but keeps local SQLite
- "Clear All Data" deletes SQLite DB, AsyncStorage, and Firestore user data
- Font size uses React Context to propagate to all Text components
- Accent color limited to 5 predefined accessible options

---

## 18. Profile Screen

### Purpose
The student's personal profile page. Displays avatar, name, level, XP, stats summary, recent achievements, and active goals. Also serves as the entry point to Settings. Accessible via bottom tab.

### ASCII Wireframe

```
┌───────────────────────────┐
│  ======================== │  <- Status bar
│                      [=]  │  <- Settings gear icon (top-right)
│                           │
│  ┌─────────────────────┐  │
│  │                     │  │
│  │      ┌──────┐       │  │
│  │      │ ~~~~ │       │  │  <- Avatar (96px circle)
│  │      │ ~J~  │       │  │     Tap to change avatar
│  │      │ ~~~~ │       │  │
│  │      └──────┘       │  │
│  │      Jane Smith     │  │  <- Display name (20sp bold)
│  │      Year 10        │  │  <- Grade level (muted)
│  │      Joined Apr 2026│  │  <- Join date
│  │                     │  │
│  └─────────────────────┘  │
│                           │
│  ┌─────────────────────┐  │
│  │  Level 3 · Achiever │  │  <- Level card
│  │  ▓▓▓▓▓▓▓▓░░░░░░░░  │  │
│  │  620 / 1000 XP      │  │
│  └─────────────────────┘  │
│                           │
│  ┌──────┐ ┌──────┐ ┌────┐ │
│  │  7   │ │  12  │ │  3 │ │  <- Stats row
│  │Streak│ │Badge │ │Goal│ │
│  └──────┘ └──────┘ └────┘ │
│                           │
│  Recent Badges            │  <- Section header + "See All ->"
│  ─────────────────────    │
│  ┌────┐ ┌────┐ ┌────┐    │
│  │ ** │ │ ** │ │ ** │    │  <- Last 3 earned badges
│  │7Day│ │Goal│ │Dest│    │
│  └────┘ └────┘ └────┘    │
│                           │
│  Active Goals             │  <- Section header + "See All ->"
│  ─────────────────────    │
│  ┌─────────────────────┐  │
│  │ Math Excellence     │  │  <- Goal summary card
│  │ ▓▓▓▓▓░░░░░  60%    │  │
│  │ 3 of 5 milestones   │  │
│  └─────────────────────┘  │
│  ┌─────────────────────┐  │
│  │ Science Project     │  │
│  │ ▓▓░░░░░░░░  20%    │  │
│  │ 1 of 5 milestones   │  │
│  └─────────────────────┘  │
│                           │
│  ┌────┬────┬────┬────┐    │
│  │Home│Goal│Stat│ Me │    │  <- Bottom tab bar
│  │ ○  │ ○  │ ○  │ ◉  │    │     Me tab active
│  └────┴────┴────┴────┘    │
└───────────────────────────┘
```

### Edit Profile Modal (Bottom Sheet)

```
┌───────────────────────────┐
│  Edit Profile             │  <- Bottom sheet
│  ─────────────────────    │
│                           │
│      ┌──────┐             │
│      │ ~~~~ │             │  <- Current avatar (tappable)
│      │ ~J~  │             │
│      │ ~~~~ │             │
│      └──────┘             │
│      [ Change Avatar ]    │
│                           │
│  Display Name             │
│  ┌─────────────────────┐  │
│  │ Jane Smith          │  │
│  └─────────────────────┘  │
│                           │
│  Grade / Year Level    v  │
│  ┌─────────────────────┐  │
│  │ Year 10             │  │
│  └─────────────────────┘  │
│                           │
│  ┌─────────────────────┐  │
│  │       Save          │  │
│  └─────────────────────┘  │
└───────────────────────────┘
```

### UI Components

| Component | Library / Type | Notes |
|---|---|---|
| `ScrollView` | RN Core | Full-screen scroll |
| `TouchableOpacity` (avatar) | RN Core | Opens avatar picker |
| `TouchableOpacity` (settings) | RN Core | Navigates to Settings |
| `Animated.View` (XP bar) | Reanimated 3 | Level progress bar |
| `FlatList` (badges) | RN Core | Horizontal badge row |
| `FlatList` (goals) | RN Core | Vertical goal cards |
| `BottomSheet` | @gorhom/bottom-sheet | Edit profile modal |
| `TextInput` | RN Core | Name edit |
| `Picker` | RN Core | Grade level |
| `BottomTabBar` | React Navigation | Tab bar (Me tab active) |

### Navigation Flow

```
Bottom Tab (Me)
    |
    +--> Profile Screen
              |
              +-- Settings gear    -->  Settings
              +-- See All badges   -->  Rewards & Badges
              +-- See All goals    -->  Goal Detail (list)
              +-- Goal card tap    -->  Goal Detail
              +-- Avatar tap       -->  (avatar picker bottom sheet)
              +-- Edit profile     -->  (edit bottom sheet, same screen)
```

### State Managed

```
Zustand (userStore):
  - user: User (name, avatar, xp, level, streak, joinDate)
  - badges: Badge[] (last 3 shown)
  - updateProfile(partial: Partial<User>): void

Zustand (goalStore):
  - activeGoals: Goal[]

Local (component):
  - isEditModalOpen: boolean
  - editName: string
  - editGrade: string
```

### Key Interactions & Animations

- **Avatar tap**: Bottom sheet slides up with avatar picker grid
- **XP bar**: Animates fill on mount with `withTiming`
- **Badge row**: Badges fade in with staggered `withDelay`
- **Edit save**: Profile updates optimistically, syncs to Firestore in background
- **Settings icon**: Subtle rotation animation on tap (90deg with `withSpring`)
- **Pull-to-refresh**: Refetches user data and goals from SQLite/Firestore

### Special Notes

- Profile screen is the "Me" tab in the bottom navigation
- Avatar change propagates to all screens immediately via Zustand
- Level-up animation can be triggered from this screen if XP threshold crossed
- Stats row taps: Streak -> Streak Calendar, Badge -> Rewards & Badges, Goal -> Goal list
- Share profile: generates a shareable card image with stats (react-native-view-shot)

---

## Navigation Architecture Summary

```
Stack Navigator (Root)
|
+-- Auth Stack (unauthenticated)
|   +-- SplashScreen
|   +-- OnboardingScreen
|   +-- LoginRegisterScreen
|   +-- ProfileSetupScreen
|
+-- Main Stack (authenticated)
    +-- Bottom Tab Navigator
    |   +-- HomeStack
    |   |   +-- HomeDashboard          (tab: Home)
    |   |   +-- GoalDetail
    |   |   +-- MilestoneTracker
    |   |   +-- DestinationUnlock
    |   |   +-- GoalCreation
    |   |
    |   +-- StatsStack
    |   |   +-- ProgressCharts         (tab: Stats)
    |   |   +-- StreakCalendar
    |   |   +-- Leaderboard
    |   |
    |   +-- ProfileStack
    |       +-- ProfileScreen          (tab: Me)
    |       +-- RewardsBadges
    |       +-- Settings
    |       +-- SubjectCategoryManager
    |       +-- NotificationsReminders
    |
    +-- Modal Screens (presented over tabs)
        +-- DailyCheckIn
        +-- LevelUpCelebration
        +-- DestinationFullUnlock
```

## Global State Architecture (Zustand Stores)

```
authStore
  - isAuthenticated: boolean
  - user: User | null
  - login(), logout(), setUser()

userStore
  - user: User
  - badges: Badge[]
  - xpHistory: XPEvent[]
  - addXP(), updateProfile(), checkIn()

goalStore
  - goals: Goal[]
  - selectedGoal: Goal | null
  - milestones: Milestone[]
  - createGoal(), updateGoal(), deleteGoal()
  - completeMilestone(), fetchGoals()

destinationStore
  - destinations: Destination[]
  - activeDestination: Destination | null
  - unlockSection(), setFullyUnlocked()

categoryStore
  - categories: Category[]
  - addCategory(), updateCategory(), deleteCategory()

notificationStore
  - settings: NotificationSettings
  - history: NotificationRecord[]
  - updateSettings()

settingsStore
  - theme, fontSize, accentColor
  - cloudSyncEnabled, showOnLeaderboard
  - updateSetting()

leaderboardStore
  - weeklyRankings: LeaderboardEntry[]
  - allTimeRankings: LeaderboardEntry[]
  - currentUserRank: number
  - fetchLeaderboard()
```

## XP & Gamification Reference

| Action | XP Reward |
|---|---|
| Daily check-in | +5 XP |
| Complete a task/note | +10 XP |
| Complete a milestone | +50 XP |
| Complete a goal | +200 XP |
| 7-day streak bonus | +100 XP |
| Destination fully unlocked | +500 XP |
| Profile setup complete | +50 XP |

| Level | Name | XP Range |
|---|---|---|
| 1 | Beginner | 0 - 200 |
| 2 | Explorer | 201 - 500 |
| 3 | Achiever | 501 - 1000 |
| 4 | Champion | 1001 - 2000 |
| 5 | Legend | 2000+ |

## Destination Reference

| Destination | Tiles | Theme |
|---|---|---|
| Eiffel Tower | 5 | Paris, France |
| Secret Garden | 4 | Enchanted nature |
| Space Station | 7 | Outer space |
| Ancient Pyramid | 5 | Egypt |
| Underwater World | 6 | Ocean depths |
| Mountain Summit | 5 | Alpine peak |
| City Skyline | 8 | Urban night |
| Northern Lights | 4 | Arctic aurora |

---

*Document generated for Milestone v1.0.0 — React Native CLI — April 2026*
