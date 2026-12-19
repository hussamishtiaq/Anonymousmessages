# 💬 Anonymous Messages

A full-stack anonymous messaging app built with Next.js, TypeScript and MongoDB, with email-verified accounts and a private dashboard for each user.

## 🚀 Project Status

In active development.

| Area | State |
| --- | --- |
| Sign up, email verification, sign in | ✅ Built |
| Dashboard: profile link, accept-messages switch, delete | ✅ Built |
| Send message API | ✅ Built |
| AI message suggestions API | ✅ Built, not yet connected to the UI |
| Inbox listing | 🛠️ Route file is named `route..ts`, so Next.js does not serve it yet |
| Public send page `/u/[username]` | 🛠️ Placeholder |

## 🧱 Architecture Overview

```text
Browser (React pages)
   ↓
Next.js middleware (session redirects)
   ↓
Route handlers (/api)  →  Zod schemas
   ↓
Mongoose models        →  MongoDB
   ↓
Resend (verification email) · OpenAI (suggestions)
```

## 🔹 Layers

- **Pages** (`src/app/(app)`, `src/app/(auth)`): home, dashboard, sign up, sign in, verify
- **API** (`src/app/api`): sign-up, verify-code, check-username-unique, auth, accept-messages, get-messages, send-message, delete-message, suggestmessage
- **Validation** (`src/schema`): Zod schemas shared with the forms
- **Data** (`src/models`): users, with messages embedded in the user document
- **Email** (`emails/`, `src/helper`): React Email template sent through Resend

## 📁 Project Structure

```text
├── emails/            # Verification email template
└── src/
    ├── app/           # Pages and API route handlers
    ├── components/    # Navbar, message card, UI kit
    ├── context/       # Auth session provider
    ├── helper/        # Email sending
    ├── lib/           # Database and Resend clients
    ├── models/        # Mongoose models
    ├── schema/        # Zod schemas
    ├── types/         # Shared types
    └── middleware.ts  # Route protection
```

## ⚙️ Getting Started

```bash
git clone https://github.com/hussamishtiaq/Anonymousmessages.git
cd Anonymousmessages
npm install
npm run dev        # http://localhost:3000
```

Create `.env.local`:

```env
MONGODB_URI=
NEXTAUTH_SECRET=
RESEND_API_KEY=
OPENAI_API_KEY=    # only for message suggestions
```

## 🔮 Planned Features

- Finish the public send page
- Fix the inbox route filename
- Send a new code when an unverified email signs up again
- Show AI suggestions on the send page
- Automated tests

## 🛠️ Tech Stack

Next.js 15 · React 19 · TypeScript · MongoDB + Mongoose · NextAuth · bcryptjs · Zod · React Hook Form · Tailwind CSS 4 · shadcn/ui · Resend + React Email · Vercel AI SDK

## 📌 Notes

- Passwords are hashed with bcrypt.
- Verification codes expire after one hour.

## 👨‍💻 Author

**Hussam Ishtiaq** · [GitHub](https://github.com/hussamishtiaq)

## ⭐ Goal

To practise a complete full-stack flow in Next.js: authentication, email verification, validation and data modelling.
