# ✈️ VOYX Travel SIM Sales Dashboard – Summer Bootcamp 2026 Project Report 🚀

---

## 🌟 1. Project Introduction & Overview

Welcome to **VOYX**, a next-generation **Travel SIM & eSIM Sales Analytics Dashboard** developed as the capstone project for **Summer Bootcamp 2026**! 🎓📱

As international travel expands rapidly across global markets, telecom and travel tech providers face the challenge of tracking daily sales agent performance, regional SIM activations, revenue growth, and target fulfillments in real-time. **VOYX** bridges this gap by providing a full-stack, pixel-perfect, interactive sales dashboard designed to monitor global SIM distributions, sales representative performance, top travel destinations, and commission payouts.

Integrated directly with a **Supabase PostgreSQL backend** via secure publishable API keys (`sb_publishable_c-9Dar23VeTsLXo9_rrUkg_lJwJW3Ax`), VOYX delivers real-time data sync, high-contrast dark/light modes, interactive growth charts, and instant CSV report exports. The application empowers management to evaluate top sales representatives, identify peak travel destination markets, and streamline financial wallet payouts seamlessly from a single unified interface.

---

## ✨ 2. Key Features

- 🎨 **8 Creative Themes**: Instant switching between **Voyx Light Classic**, **Obsidian Cyberpunk**, **Cyber Neon Glass**, **Sunset Coral**, **Emerald Executive**, **Midnight Sapphire**, **Synthwave 80s**, and **Nordic Frost**.
- 🥇 **Gamified Leaderboard**: Metallic rank badges (🥇 Gold, 🥈 Silver, 🥉 Bronze), rep avatar initials (`FZ`, `TL`...), and dynamic target completion bars.
- 📈 **Interactive Charts**: Daily sales trend charts & monthly cumulative growth curves (Chart.js) with `7D`, `15D`, and `30D` period filters.
- 🌍 **Top Travel Destinations Tracker**: Real-time ranking of top destination SIM sales (Thailand, Singapore, Malaysia, Vietnam).
- 💼 **Wallet & Payout View**: Dedicated tab to track total platform balance (`₹4,892,450.00`), commission splits, and transaction history.
- 📥 **1-Click CSV Export**: Export sales leaderboard data directly to a `.csv` file for offline reporting.
- ⚡ **Supabase Live API Integration**: Real-time sync with Supabase backend (`sb_publishable_c-9Dar23VeTsLXo9_rrUkg_lJwJW3Ax`).

---

## 🛠️ 3. Technology Stack

| Layer | Technologies & Tools Used |
| :--- | :--- |
| **Frontend Core** | HTML5, Modern JavaScript (ES6+), Vanilla CSS3 |
| **Design & UI** | CSS Custom Properties (Variables), Glassmorphism, CSS Grid & Flexbox |
| **Data Visualization** | Chart.js 4.0 |
| **Icons & Typography** | FontAwesome 6, Google Fonts (*Outfit*, *Inter*, *Plus Jakarta Sans*) |
| **Backend & Database** | Supabase (PostgreSQL, Supabase JS SDK v2, REST API) |
| **Authentication & Security** | Supabase Row Level Security (RLS) & Anon/Publishable API Key Auth |

---

## 🗄️ 4. Database Tables (Supabase PostgreSQL)

1. 🏆 `sales_leaderboard`: Stores sales rep performance, `#DAY`, `#MTD`, `MTD REV`, `ARPU`, and `TARGET %`.
2. ✈️ `top_destinations`: Stores order counts categorized by travel country/region.
3. 📊 `daily_summary`: Daily June sales aggregated data for line charts.
4. 📈 `monthly_summary`: Month-over-month cumulative growth curve data.
5. 💳 `wallet_transactions`: Logs agent payout requests and commission split settlements.

---

## 🧩 5. Core Dashboard Modules

1. 📌 **Header & Navigation Module**: Brand logo, date indicator, 8-theme quick switcher bar, CSV export, Supabase API modal toggle.
2. 💳 **Performance Stat Cards**: Today Performance (Hero card with sparklines), June MTD, Prev Month Same Day, Prev Month total metrics.
3. 🏆 **Sales Leaderboard Module**: Ranked performance table for 7 sales reps with avatar bubbles and target bars.
4. 🌍 **Top Destinations Module**: Ranked list of destination package volumes.
5. 📈 **Analytics Charts Module**: Daily line chart & monthly area growth curve.
6. 💰 **Wallet Summary View**: Secondary tab for balance management, payouts, and transaction history.
7. 🔌 **Supabase Live API Banner**: Inline connection bar for live database streaming.

---

## 🌟 6. Project Summary

The **VOYX Travel SIM Sales Dashboard** is a complete, enterprise-grade, full-stack analytics project for **Summer Bootcamp 2026**. It combines modern glassmorphic web design, multi-theme customization, real-time analytics, and a live Supabase PostgreSQL backend into an intuitive, high-performance application! 🏆🎉
