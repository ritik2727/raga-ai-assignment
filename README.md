# 🏥 MediCore — B2B Healthcare SaaS Platform

React 18 + TypeScript + Tailwind CSS + Zustand + Firebase Auth

---

## 🔥 How to Get Firebase Credentials (Step-by-Step)

### Step 1 — Create a Firebase Project
1. Open **https://console.firebase.google.com**
2. Click **"Add project"**
3. Enter a project name (e.g. `medicore-health`)
4. Disable Google Analytics (optional) → Click **"Create project"**
5. Wait for project to be created → Click **"Continue"**

### Step 2 — Register a Web App
1. On your project dashboard, click the **`</>`** (Web) icon
2. Enter an app nickname: `medicore-web`
3. Click **"Register app"**
4. Firebase shows your config — **copy it**, it looks like this:
```js
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```
5. Click **"Continue to console"**

### Step 3 — Enable Email/Password Auth
1. In left sidebar → **Build → Authentication**
2. Click **"Get started"**
3. Click **"Email/Password"**
4. Toggle **"Enable"** → Click **"Save"**
5. Go to the **"Users"** tab → Click **"Add user"**
6. Enter email + password (e.g. `admin@medicore.com` / `Medicore@123`)

### Step 4 — Add Credentials to Your Project
1. Copy `.env.example` → rename to `.env`
2. Paste your Firebase values:
```env
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

---

## 🚀 Installation & Running

```bash
# 1. Install dependencies
npm install

# 2. Create your .env file
cp .env.example .env
# Then fill in your Firebase credentials

# 3. Start development server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

---

## 📁 Project Structure

```
medicore/
├── public/
│   ├── sw.js                    # Service Worker (push notifications)
│   └── favicon.svg
├── src/
│   ├── App.tsx                  # Root — page routing
│   ├── main.tsx                 # Entry point + SW registration
│   ├── index.css                # Tailwind directives + custom classes
│   │
│   ├── firebase/
│   │   └── config.ts            # Firebase initialization
│   │
│   ├── store/
│   │   └── useAppStore.ts       # Zustand global state
│   │
│   ├── types/
│   │   └── index.ts             # All TypeScript interfaces
│   │
│   ├── data/
│   │   └── mockData.ts          # Mock patients, notifications, chart data
│   │
│   ├── hooks/
│   │   ├── useToast.ts          # Toast helper
│   │   └── useNotifications.ts  # Browser Notification API
│   │
│   ├── utils/
│   │   └── helpers.ts           # cn(), getInitials(), formatDate()
│   │
│   ├── components/
│   │   ├── Sidebar.tsx          # Navigation sidebar
│   │   ├── Topbar.tsx           # Top header bar
│   │   ├── NotifPanel.tsx       # Notifications dropdown
│   │   ├── Toast.tsx            # Toast notification system
│   │   ├── Modal.tsx            # Reusable modal
│   │   ├── Avatar.tsx           # Patient avatar (S/M/L)
│   │   └── StatusChip.tsx       # active/pending/critical badge
│   │
│   └── pages/
│       ├── LoginPage.tsx        # Firebase Auth login
│       ├── DashboardPage.tsx    # KPIs, charts, activity
│       ├── AnalyticsPage.tsx    # Metrics, line chart, donut chart
│       ├── PatientsPage.tsx     # Grid/List view with search + add
│       └── PatientDetailPage.tsx # Tabs: overview / vitals / history
│
├── .env.example                 # Firebase env template
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## ✅ Features

| Feature | Status |
|---|---|
| Firebase Email/Password Auth | ✅ |
| Form validation (email, password) | ✅ |
| Dashboard with KPI cards + bar chart | ✅ |
| Analytics — line chart + donut chart | ✅ |
| Patient Grid View | ✅ |
| Patient List View (table) | ✅ |
| Grid ↔ List toggle switch | ✅ |
| Live search patients | ✅ |
| Add patient modal | ✅ |
| Patient detail with 3 tabs | ✅ |
| Service Worker registered | ✅ |
| Browser push notifications | ✅ |
| Toast notification system | ✅ |
| Zustand global state | ✅ |
| TypeScript throughout | ✅ |
| Tailwind CSS styling | ✅ |
| Fully responsive | ✅ |

---

## 🛠 Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| TypeScript | Type safety |
| Tailwind CSS 3 | Styling |
| Zustand | Global state management |
| Firebase Auth | Authentication |
| Vite | Build tool |
| Lucide React | Icons (optional) |
| Recharts | Charts (optional upgrade) |
