# Mini App - Next.js Web Storefront & Admin Dashboard 🎨

A rich, aesthetic, and dynamic web application built with **Next.js 16 (App Router), React 19, Tailwind CSS v4, and Framer Motion**. It provides both a stunning customer storefront and a comprehensive management dashboard for online store owners and platform administrators.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 16 (App Router with Turbopack support)
- **UI & Components**: React 19, Shadcn UI, Lucide React Icons
- **Styling**: Tailwind CSS v4, Vanilla CSS Design System, Glassmorphism & Dark/Light Mode support
- **Animations**: Framer Motion for dynamic micro-animations, page transitions, and interactive drawers
- **Internationalization**: Next-Intl (Supporting English `en` and Khmer `km`)
- **Authentication**: NextAuth.js (v4) with JWT session persistence communicating with the Express API
- **State & Data**: Zustand, React Query, Recharts for financial analytics

---

## ✨ Features

### 🛍️ Dynamic Customer Storefront (`/[locale]/store/[slug]`)
- **Responsive Grid & Animations**: Smooth Framer Motion animations on product cards, category filters, and hover states.
- **Product Detail Views**: Rich image galleries, variant selection, and instant stock verification.
- **Interactive Cart & Checkout**: Slide-over cart drawer with real-time total calculations and seamless order submission.
- **Hero Banners**: Live preview generation and custom branding per store.

### 📊 Store Owner Dashboard (`/[locale]/dashboard`)
- **Analytics Overview**: Real-time KPI cards (Orders, Revenue, Customers) and interactive Recharts revenue charts.
- **Catalog Management**: Create, edit, and delete products, manage inventory quantities, and upload Cloudinary media.
- **Order Processing**: Filter, search, and update order statuses with instant customer note visibility.
- **Invoices & Payments**: Track financial records and payment statuses.

### 👑 Super Admin Platform (`/[locale]/admin`)
- **Global Overview**: Monitor total platform tenants, user growth, uptime, and MRR statistics.
- **Tenant Administration**: View and manage all registered stores, custom slugs, and store owners.
- **SaaS Billing & Subscriptions**: Manage subscription plans and user billing lifecycles.

---

## 🚀 Getting Started

### 1. Prerequisites
Ensure you have **Node.js 18+** installed and your **Express Backend API** is running on port **5000**.

### 2. Installation
Install the project dependencies:
```bash
npm install
```

### 3. Environment Configuration
Create a `.env.local` file in the root of the `/frontend` directory:
```env
# Backend REST API URL
NEXT_PUBLIC_API_URL="http://localhost:5000/api"

# NextAuth Authentication Config
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-nextauth-secret-key"
```

### 4. Running the Development Server
Start the Next.js frontend development server (with Turbopack):
```bash
npm run dev
```
The application will run at: **`http://localhost:3000`**

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js dev server on port 3000 |
| `npm run build` | Builds and optimizes the application for production |
| `npm start` | Starts the production server on port 3000 |
| `npm run lint` | Runs ESLint code quality checks |
| `npx tsc --noEmit` | Type-checks the frontend TypeScript codebase |
