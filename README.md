<div align="center">

# Milestone

### Student Progress Tracker

A gamified mobile application that transforms academic goal-setting into an immersive, visual journey — where every completed milestone unlocks a piece of a destination image, turning hard work into discovery.

[![React Native](https://img.shields.io/badge/React%20Native-0.73-61DAFB?style=flat-square&logo=react)](https://reactnative.dev/)
[![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20iOS-green?style=flat-square)](https://reactnative.dev/)
[![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](./LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)

</div>

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [App Concept](#2-app-concept)
3. [Features](#3-features)
4. [Tech Stack](#4-tech-stack)
5. [Data Models](#5-data-models)
6. [Gamification System](#6-gamification-system)
7. [Destinations](#7-destinations)
8. [Screen Map](#8-screen-map)
9. [Folder Structure](#9-folder-structure)
10. [Environment Setup](#10-environment-setup)
11. [Installation & Setup](#11-installation--setup)
12. [Running the App](#12-running-the-app)
13. [Building for Release](#13-building-for-release)
14. [Environment Variables](#14-environment-variables)
15. [Contributing](#15-contributing)
16. [License](#16-license)

---

## 1. Project Overview

**Milestone** is a React Native CLI application built for students who want to track academic goals with a sense of purpose and reward. Unlike conventional to-do or planner apps, Milestone introduces a visual unlock mechanic — completing milestones progressively reveals sections of a destination image (e.g., the Eiffel Tower, a Space Station, an Ancient Pyramid), creating a puzzle-like experience that motivates students to keep going.

The app is built entirely with **React Native CLI** (not Expo), targeting both **Android** and **iOS** from a single codebase, with optional Firebase backend support for cross-device sync.

---

## 2. App Concept

Students create **Goals** (e.g., "Pass my Physics exam") and break them down into **Milestones** (e.g., "Complete Chapter 3", "Finish past papers"). Each goal is paired with a **Destination** — a scenic or iconic image divided into sections.

Every time a milestone is completed:

- A section of the destination image is **revealed** (like a mosaic or puzzle piece unlocking)
- The student earns **XP** and progresses through **levels**
- Badges and streaks are tracked

When all milestones are completed and the destination is **fully revealed**, a confetti celebration fires and the student earns a large XP bonus — making goal completion feel genuinely rewarding.

---

## 3. Features

- **Goal & Milestone Management** — Create, edit, and track goals with structured milestones and due dates
- **Visual Destination Unlock** — Progressive image reveal tied to milestone completion (mosaic/puzzle mechanic)
- **XP & Leveling System** — Earn experience points for every action; level up from Beginner to Legend
- **Streak Tracking** — Daily check-in streaks with bonus XP rewards
- **Badge System** — Earn badges for streaks, speed, subject categories, and destination unlocks
- **Progress Charts** — Weekly and monthly progress visualizations via Victory Native
- **Calendar View** — Milestone due dates and completion history on a calendar
- **Push Notifications** — Reminders for upcoming milestones and daily check-ins
- **Offline-First** — SQLite local database; works fully without internet
- **Optional Cloud Sync** — Firebase Auth + Firestore for cross-device synchronization
- **Confetti Celebrations** — Full-screen confetti cannon on goal/destination completion
- **Dark & Light Mode** — Adaptive theming

---

## 4. Tech Stack

### Core

| Technology          | Version | Purpose                                    |
| ------------------- | ------- | ------------------------------------------ |
| React Native CLI    | 0.73.x  | Cross-platform mobile framework (not Expo) |
| TypeScript          | 5.x     | Type safety across the entire codebase     |
| React Navigation v6 | ^6.x    | Stack, Tab, and Drawer navigation          |
| Zustand             | ^4.x    | Lightweight global state management        |

### UI & Animation

| Technology                   | Purpose                                                          |
| ---------------------------- | ---------------------------------------------------------------- |
| React Native Reanimated 3    | High-performance animations (gesture-driven, layout transitions) |
| Lottie React Native          | JSON-based vector animations for celebrations and loading states |
| React Native SVG             | SVG rendering for destination image overlays and section masks   |
| React Native Masked View     | Masked/clipped views for the progressive image reveal effect     |
| React Native Blur            | Blur effects on locked destination sections                      |
| React Native Confetti Cannon | Full-screen confetti on goal/destination completion              |

### Data & Storage

| Technology                  | Purpose                                                  |
| --------------------------- | -------------------------------------------------------- |
| react-native-sqlite-storage | Local SQLite database for offline-first data persistence |
| Firebase Auth               | Optional user authentication (email/password, Google)    |
| Firebase Firestore          | Optional cloud sync for goals, milestones, and progress  |

### Utilities

| Technology                     | Purpose                                            |
| ------------------------------ | -------------------------------------------------- |
| Victory Native                 | Charts and progress graphs (weekly/monthly views)  |
| React Native Calendars         | Calendar view for milestone scheduling and history |
| React Native Push Notification | Local push notifications for reminders             |
| React Native Vector Icons      | Icon library                                       |

---

## 5. Data Models

```typescript
interface User {
  id: string;
  name: string;
  avatar: string;
  xp: number;
  level: string;
  streak: number;
  lastActiveDate: string; // ISO date string
}

interface Goal {
  id: string;
  userId: string;
  title: string;
  category: string; // e.g., "Math", "Science", "Language"
  destinationId: string;
  milestones: Milestone[];
  startDate: string;
  endDate: string;
  difficulty: "easy" | "medium" | "hard";
  status: "active" | "completed" | "paused";
}

interface Milestone {
  id: string;
  goalId: string;
  title: string;
  dueDate: string;
  completed: boolean;
  completedAt: string | null;
  xpReward: number;
  unlocksSection: number; // index of the destination section this milestone reveals
}

interface Destination {
  id: string;
  name: string;
  imageUrl: string;
  totalSections: number;
  unlockedSections: number[];
  fullyUnlocked: boolean;
}

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: string | null;
  isEarned: boolean;
}
```

---

## 6. Gamification System

### XP Rewards

| Action                     | XP Earned |
| -------------------------- | --------- |
| Complete a task            | +10 XP    |
| Complete a milestone       | +50 XP    |
| Complete a goal            | +200 XP   |
| Daily check-in             | +5 XP     |
| 7-day streak bonus         | +100 XP   |
| Destination fully unlocked | +500 XP   |

### Levels

| Level    | XP Range      |
| -------- | ------------- |
| Beginner | 0 – 200       |
| Explorer | 201 – 500     |
| Achiever | 501 – 1,000   |
| Champion | 1,001 – 2,000 |
| Legend   | 2,000+        |

### Badge Categories

| Category           | Examples                                        |
| ------------------ | ----------------------------------------------- |
| Streak Badges      | 3-day, 7-day, 30-day streaks                    |
| Goal Badges        | First goal, 5 goals, 10 goals completed         |
| Speed Badges       | Complete a goal ahead of schedule               |
| Destination Badges | Unlock specific destinations                    |
| Subject Badges     | Complete goals in Math, Science, Language, etc. |

---

## 7. Destinations

Each destination is an image divided into sections. Completing milestones unlocks sections one by one.

| Destination      | Total Sections | Theme                   |
| ---------------- | -------------- | ----------------------- |
| Eiffel Tower     | 5              | Architecture / Travel   |
| Secret Garden    | 4              | Nature / Calm           |
| Space Station    | 7              | Science / Exploration   |
| Ancient Pyramid  | 5              | History / Mystery       |
| Underwater World | 6              | Nature / Adventure      |
| Mountain Summit  | 5              | Challenge / Achievement |
| City Skyline     | 8              | Urban / Ambition        |
| Northern Lights  | 4              | Wonder / Beauty         |

---

## 8. Screen Map

### Auth Flow

1. **Splash Screen** — Animated logo and loading state
2. **Onboarding Screen** — Feature walkthrough (3 slides)
3. **Login Screen** — Email/password + Google sign-in
4. **Register Screen** — Account creation

### Main App Flow

5. **Home / Dashboard** — Active goals, streak, XP summary, quick actions
6. **Goal List Screen** — All goals with filter/sort options
7. **Create Goal Screen** — Goal setup with destination picker
8. **Goal Detail Screen** — Milestone list + destination reveal progress
9. **Milestone Detail Screen** — Individual milestone view and completion
10. **Destination Gallery Screen** — All destinations and unlock status
11. **Destination Reveal Screen** — Full-screen mosaic unlock animation
12. **Progress / Charts Screen** — Weekly/monthly XP and completion charts
13. **Calendar Screen** — Milestone calendar view
14. **Badges Screen** — Badge collection and progress
15. **Profile Screen** — User stats, level, avatar
16. **Settings Screen** — Notifications, theme, account options
17. **Notifications Screen** — In-app notification history
18. **Celebration Screen** — Full-screen confetti + reward summary on goal completion

---

## 9. Folder Structure

```
milestone/
├── android/                        # Android native project
│   ├── app/
│   │   ├── src/main/
│   │   └── build.gradle
│   └── build.gradle
├── ios/                            # iOS native project
│   ├── Milestone/
│   ├── Milestone.xcodeproj/
│   └── Podfile
├── src/
│   ├── assets/                     # Static assets
│   │   ├── animations/             # Lottie JSON files
│   │   ├── destinations/           # Destination images (sectioned)
│   │   ├── fonts/                  # Custom fonts
│   │   └── icons/                  # App icons and badge icons
│   ├── components/                 # Reusable UI components
│   │   ├── common/                 # Buttons, inputs, cards, modals
│   │   ├── destination/            # DestinationCard, SectionReveal, MosaicGrid
│   │   ├── gamification/           # XPBar, LevelBadge, StreakCounter
│   │   ├── goals/                  # GoalCard, MilestoneItem, ProgressRing
│   │   └── charts/                 # WeeklyChart, MonthlyChart wrappers
│   ├── navigation/                 # React Navigation setup
│   │   ├── AppNavigator.tsx        # Root navigator
│   │   ├── AuthNavigator.tsx       # Auth stack
│   │   ├── MainNavigator.tsx       # Main tab/stack navigator
│   │   └── types.ts                # Navigation param types
│   ├── screens/                    # All 18 screens
│   │   ├── auth/
│   │   │   ├── SplashScreen.tsx
│   │   │   ├── OnboardingScreen.tsx
│   │   │   ├── LoginScreen.tsx
│   │   │   └── RegisterScreen.tsx
│   │   └── main/
│   │       ├── HomeScreen.tsx
│   │       ├── GoalListScreen.tsx
│   │       ├── CreateGoalScreen.tsx
│   │       ├── GoalDetailScreen.tsx
│   │       ├── MilestoneDetailScreen.tsx
│   │       ├── DestinationGalleryScreen.tsx
│   │       ├── DestinationRevealScreen.tsx
│   │       ├── ProgressScreen.tsx
│   │       ├── CalendarScreen.tsx
│   │       ├── BadgesScreen.tsx
│   │       ├── ProfileScreen.tsx
│   │       ├── SettingsScreen.tsx
│   │       ├── NotificationsScreen.tsx
│   │       └── CelebrationScreen.tsx
│   ├── store/                      # Zustand state stores
│   │   ├── useUserStore.ts
│   │   ├── useGoalStore.ts
│   │   ├── useMilestoneStore.ts
│   │   ├── useDestinationStore.ts
│   │   └── useBadgeStore.ts
│   ├── services/                   # Business logic and data services
│   │   ├── database/               # SQLite setup and queries
│   │   │   ├── db.ts               # Database initialization
│   │   │   ├── goalQueries.ts
│   │   │   ├── milestoneQueries.ts
│   │   │   └── userQueries.ts
│   │   ├── firebase/               # Firebase Auth + Firestore
│   │   │   ├── auth.ts
│   │   │   └── firestore.ts
│   │   ├── notifications/          # Push notification service
│   │   │   └── notificationService.ts
│   │   └── gamification/           # XP, level, badge calculation logic
│   │       ├── xpService.ts
│   │       ├── levelService.ts
│   │       └── badgeService.ts
│   ├── hooks/                      # Custom React hooks
│   │   ├── useGoals.ts
│   │   ├── useMilestones.ts
│   │   ├── useStreak.ts
│   │   ├── useXP.ts
│   │   └── useDestinationReveal.ts
│   ├── theme/                      # Design system
│   │   ├── colors.ts
│   │   ├── typography.ts
│   │   ├── spacing.ts
│   │   └── index.ts
│   ├── types/                      # Global TypeScript interfaces
│   │   └── index.ts
│   └── utils/                      # Helper functions
│       ├── dateUtils.ts
│       ├── formatters.ts
│       └── validators.ts
├── .env                            # Environment variables (not committed)
├── .env.example                    # Environment variable template
├── .eslintrc.js
├── .prettierrc
├── babel.config.js
├── index.js                        # App entry point
├── metro.config.js
├── package.json
├── react-native.config.js
└── tsconfig.json
```

---

## 10. Environment Setup

> **Important:** Milestone uses **React Native CLI**, not Expo. The native environment must be configured manually on your machine.

### Prerequisites

| Tool           | Minimum Version          | Notes                                                       |
| -------------- | ------------------------ | ----------------------------------------------------------- |
| Node.js        | 18.x LTS                 | Use [nvm](https://github.com/nvm-sh/nvm) to manage versions |
| npm / Yarn     | npm 9+ / Yarn 1.22+      | Package manager                                             |
| JDK            | 17 (Temurin recommended) | Required for Android builds                                 |
| Android Studio | Hedgehog (2023.1.1)+     | Android SDK, emulator, build tools                          |
| Xcode          | 15.x+                    | iOS builds — macOS only                                     |
| CocoaPods      | 1.14+                    | iOS dependency manager                                      |
| Watchman       | Latest                   | File watching for Metro bundler                             |

---

### macOS Setup (Android + iOS)

#### 1. Install Homebrew

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

#### 2. Install Node.js and Watchman

```bash
brew install node
brew install watchman
```

Or use nvm for version management:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
nvm install 18
nvm use 18
```

#### 3. Install JDK 17

```bash
brew install --cask temurin@17
```

Add to your shell profile (`~/.zshrc` or `~/.bash_profile`):

```bash
export JAVA_HOME=$(/usr/libexec/java_home -v 17)
export PATH=$JAVA_HOME/bin:$PATH
```

#### 4. Install Android Studio

1. Download [Android Studio](https://developer.android.com/studio) and install it
2. Open Android Studio → **More Actions** → **SDK Manager**
3. Under **SDK Platforms**, install:
   - Android 14 (API 34)
   - Android 13 (API 33)
4. Under **SDK Tools**, install:
   - Android SDK Build-Tools 34
   - Android Emulator
   - Android SDK Platform-Tools
   - Intel x86 Emulator Accelerator (HAXM) — Intel Macs only

Add to your shell profile:

```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
```

Reload your shell:

```bash
source ~/.zshrc
```

#### 5. Install Xcode (iOS — macOS only)

1. Install Xcode from the [Mac App Store](https://apps.apple.com/us/app/xcode/id497799835)
2. Install Xcode Command Line Tools:

```bash
xcode-select --install
```

3. Accept the Xcode license:

```bash
sudo xcodebuild -license accept
```

#### 6. Install CocoaPods

```bash
sudo gem install cocoapods
```

Or via Homebrew:

```bash
brew install cocoapods
```

---

### Windows Setup (Android only)

> iOS development requires macOS. Windows supports Android only.

#### 1. Install Node.js

Download and install Node.js 18 LTS from [nodejs.org](https://nodejs.org/).

#### 2. Install JDK 17

Download [Eclipse Temurin JDK 17](https://adoptium.net/) and install it.

Add to System Environment Variables:

- `JAVA_HOME` → `C:\Program Files\Eclipse Adoptium\jdk-17.x.x.x-hotspot`
- Append to `Path` → `%JAVA_HOME%\bin`

#### 3. Install Android Studio

Follow the same Android Studio steps as macOS above.

Add to System Environment Variables:

- `ANDROID_HOME` → `C:\Users\<YourUsername>\AppData\Local\Android\Sdk`
- Append to `Path`:
  - `%ANDROID_HOME%\platform-tools`
  - `%ANDROID_HOME%\emulator`
  - `%ANDROID_HOME%\tools`
  - `%ANDROID_HOME%\tools\bin`

---

### Linux Setup (Android only)

#### 1. Install Node.js via nvm

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
nvm install 18 && nvm use 18
```

#### 2. Install JDK 17

```bash
sudo apt-get update
sudo apt-get install -y openjdk-17-jdk
```

#### 3. Install Android Studio

Download from [developer.android.com/studio](https://developer.android.com/studio), extract, and run `studio.sh`. Follow the same SDK setup steps as macOS.

Add to `~/.bashrc` or `~/.zshrc`:

```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
```

---

## 11. Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-org/milestone.git
cd milestone
```

### 2. Install JavaScript Dependencies

```bash
npm install
# or
yarn install
```

### 3. Configure Environment Variables

```bash
cp .env.example .env
```

Open `.env` and fill in your values (see [Environment Variables](#14-environment-variables)).

### 4. Install iOS Pods (macOS only)

```bash
cd ios
pod install
cd ..
```

> If you encounter pod issues, try:
>
> ```bash
> cd ios && pod deintegrate && pod install && cd ..
> ```

### 5. Link Native Assets (fonts, etc.)

```bash
npx react-native-asset
```

### 6. Verify Your Setup

```bash
npx react-native doctor
```

This will check your environment and flag any missing dependencies.

---

## 12. Running the App

### Start the Metro Bundler

Always start Metro before running on a device or emulator:

```bash
npm start
# or
yarn start
```

To reset the Metro cache:

```bash
npm start -- --reset-cache
```

---

### Android

#### Run on Emulator

1. Open Android Studio → **Device Manager** → Start an AVD (Android Virtual Device)
2. In a new terminal:

```bash
npm run android
# or
yarn android
```

#### Run on Physical Device

1. Enable **Developer Options** on your Android device:
   - Go to **Settings** → **About Phone** → tap **Build Number** 7 times
2. Enable **USB Debugging** under **Developer Options**
3. Connect your device via USB
4. Verify the device is detected:

```bash
adb devices
```

5. Run the app:

```bash
npm run android
```

#### Target a Specific Device

```bash
npx react-native run-android --deviceId <device-id>
```

---

### iOS (macOS only)

#### Run on Simulator

```bash
npm run ios
# or
yarn ios
```

#### Run on a Specific Simulator

```bash
npx react-native run-ios --simulator "iPhone 15 Pro"
```

List available simulators:

```bash
xcrun simctl list devices
```

#### Run on Physical Device

1. Open `ios/Milestone.xcworkspace` in Xcode (use `.xcworkspace`, not `.xcodeproj`)
2. Select your device from the device dropdown
3. Set your **Team** under **Signing & Capabilities**
4. Press **Run** (Cmd + R) or use:

```bash
npx react-native run-ios --device "Your iPhone Name"
```

---

## 13. Building for Release

### Android — Release APK

#### 1. Generate a Signing Keystore

```bash
keytool -genkeypair -v \
  -storetype PKCS12 \
  -keystore android/app/milestone-release.keystore \
  -alias milestone-key \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000
```

#### 2. Configure Signing in Gradle

Add to `android/gradle.properties`:

```properties
MILESTONE_UPLOAD_STORE_FILE=milestone-release.keystore
MILESTONE_UPLOAD_KEY_ALIAS=milestone-key
MILESTONE_UPLOAD_STORE_PASSWORD=your_store_password
MILESTONE_UPLOAD_KEY_PASSWORD=your_key_password
```

Update `android/app/build.gradle`:

```groovy
android {
    ...
    signingConfigs {
        release {
            storeFile file(MILESTONE_UPLOAD_STORE_FILE)
            storePassword MILESTONE_UPLOAD_STORE_PASSWORD
            keyAlias MILESTONE_UPLOAD_KEY_ALIAS
            keyPassword MILESTONE_UPLOAD_KEY_PASSWORD
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled true
            proguardFiles getDefaultProguardFile("proguard-android.txt"), "proguard-rules.pro"
        }
    }
}
```

#### 3. Build the Release APK

```bash
cd android
./gradlew assembleRelease
```

Output: `android/app/build/outputs/apk/release/app-release.apk`

#### 4. Build Release AAB (for Google Play)

```bash
cd android
./gradlew bundleRelease
```

Output: `android/app/build/outputs/bundle/release/app-release.aab`

---

### iOS — Release IPA (macOS only)

#### 1. Configure Signing in Xcode

1. Open `ios/Milestone.xcworkspace` in Xcode
2. Select the **Milestone** target → **Signing & Capabilities**
3. Set your **Team** and ensure **Automatically manage signing** is checked (or configure manual provisioning profiles)

#### 2. Build Archive via Xcode

1. Set the scheme to **Milestone** and the destination to **Any iOS Device (arm64)**
2. Go to **Product** → **Archive**
3. Once archived, the **Organizer** window opens
4. Click **Distribute App** → choose **App Store Connect** or **Ad Hoc**
5. Follow the wizard to export the `.ipa`

#### 3. Build Archive via Command Line

```bash
xcodebuild -workspace ios/Milestone.xcworkspace \
  -scheme Milestone \
  -configuration Release \
  -archivePath build/Milestone.xcarchive \
  archive
```

Export the IPA:

```bash
xcodebuild -exportArchive \
  -archivePath build/Milestone.xcarchive \
  -exportOptionsPlist ios/ExportOptions.plist \
  -exportPath build/output
```

> Create `ios/ExportOptions.plist` with your export method (`app-store`, `ad-hoc`, or `development`).

---

## 14. Environment Variables

Copy `.env.example` to `.env` and configure the following:

```env
# App
APP_ENV=development                         # development | staging | production

# Firebase (optional — for cloud sync)
FIREBASE_API_KEY=your_firebase_api_key
FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your_sender_id
FIREBASE_APP_ID=your_app_id

# Push Notifications
PUSH_NOTIFICATION_SENDER_ID=your_sender_id
```

> **Security:** Never commit `.env` to version control. It is listed in `.gitignore` by default.

---

## 15. Contributing

Contributions are welcome. Please follow the guidelines below to maintain code quality and consistency.

### Getting Started

1. **Fork** the repository
2. **Clone** your fork:
   ```bash
   git clone https://github.com/your-username/milestone.git
   ```
3. **Create a feature branch** from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```
4. **Install dependencies** and set up your environment (see [Installation & Setup](#11-installation--setup))

### Development Workflow

- Follow the existing folder structure and naming conventions
- Write TypeScript — avoid using `any` types
- Keep components small and focused on a single responsibility
- Use Zustand stores for shared state; keep local state in components where appropriate
- All database operations must go through the `services/database/` layer
- Gamification logic (XP, levels, badges) must go through `services/gamification/`

### Code Style

This project uses ESLint and Prettier. Run the linter before committing:

```bash
npm run lint
npm run lint:fix   # auto-fix where possible
```

Format code:

```bash
npm run format
```

### Commit Message Convention

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add destination reveal animation
fix: correct XP calculation for streak bonus
refactor: extract milestone completion logic to service
chore: update CocoaPods dependencies
docs: update README setup instructions
```

### Pull Request Guidelines

- Keep PRs focused — one feature or fix per PR
- Include a clear description of what changed and why
- Reference any related issues: `Closes #42`
- Ensure the app builds and runs on both Android and iOS before submitting
- Screenshots or screen recordings are appreciated for UI changes

### Reporting Issues

Use [GitHub Issues](https://github.com/your-org/milestone/issues) to report bugs or request features. Include:

- Device and OS version
- Steps to reproduce
- Expected vs actual behavior
- Relevant logs or screenshots

---

## 16. License

```
MIT License

Copyright (c) 2026 Milestone Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

<div align="center">

Built with focus, for students who have goals worth chasing.

</div>
