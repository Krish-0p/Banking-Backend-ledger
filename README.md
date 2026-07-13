<div align="center">

# 🏦 BankCore API

### A Production-Grade Banking Backend System Built with Node.js

[![Node.js](https://img.shields.io/badge/Node.js-v18%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.x-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![JWT](https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

*A comprehensive, production-ready RESTful API simulating core banking operations — built with security, scalability, and real-world engineering patterns at its core.*

[Features](#-key-features) · [Architecture](#-system-architecture) · [API Reference](#-api-reference) · [Getting Started](#-getting-started) · [Security](#-security-design)

</div>

---

## 📌 Project Overview

**BankCore API** is a fully functional banking backend system designed to mirror the architecture and logic found in real-world financial platforms. The system handles user authentication, account lifecycle management, fund transfers, and a double-entry ledger — all underpinned by idempotency guarantees, JWT-based security, and async email notifications.

This project was engineered from the ground up with production-level concerns in mind: secure password storage, token invalidation via a blacklist, aggregation pipelines for derived balances, and transactional state machines for financial operations.

> Built to demonstrate deep understanding of backend systems, financial logic, and secure API design — not just CRUD.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🔐 **Secure Authentication** | JWT-based login with cookie transport, bcrypt password hashing, and token blacklisting on logout |
| 💳 **Account Management** | Full account lifecycle — creation, status checks, and ownership validation |
| 💸 **Transaction Engine** | Multi-step fund transfers with `PENDING → COMPLETED` state machine |
| 📒 **Double-Entry Ledger** | Every transaction writes two ledger entries (debit + credit) for full auditability |
| 🔁 **Idempotency Validation** | Duplicate transaction detection to prevent double-charges in unreliable networks |
| 📧 **Email Notifications** | Automated transactional emails via Nodemailer for registration and fund transfers |
| 🧮 **Balance via Aggregation** | Real-time balance derived from the ledger using MongoDB Aggregation Pipelines |
| 🛡️ **Auth Middleware** | Route protection layer that validates JWT tokens and blocks blacklisted sessions |

---

## 🏗️ System Architecture

```
┌────────────────────────────────────────────────────────┐
│                     Client / Postman                   │
└──────────────────────────┬─────────────────────────────┘
                           │ HTTP Requests
                           ▼
┌────────────────────────────────────────────────────────┐
│                   Express.js Server                    │
│  ┌───────────┐  ┌─────────────┐  ┌──────────────────┐ │
│  │   Auth    │  │   Account   │  │   Transaction    │ │
│  │  Router   │  │   Router    │  │     Router       │ │
│  └─────┬─────┘  └──────┬──────┘  └────────┬─────────┘ │
│        │               │                  │            │
│  ┌─────▼───────────────▼──────────────────▼─────────┐ │
│  │              Auth Middleware (JWT Guard)          │ │
│  └──────────────────────┬────────────────────────────┘ │
│                         │                              │
│  ┌──────────────────────▼────────────────────────────┐ │
│  │                  Controllers                      │ │
│  │  AuthController │ AccountController │ TxController│ │
│  └──────────────────────┬────────────────────────────┘ │
└─────────────────────────┼──────────────────────────────┘
                          │ Mongoose ODM
                          ▼
┌────────────────────────────────────────────────────────┐
│                   MongoDB Atlas                        │
│  ┌──────────┐ ┌──────────┐ ┌───────────┐ ┌──────────┐ │
│  │  Users   │ │ Accounts │ │Transactions│ │  Ledger  │ │
│  └──────────┘ └──────────┘ └───────────┘ └──────────┘ │
│              ┌──────────┐                              │
│              │Blacklist │                              │
│              └──────────┘                              │
└────────────────────────────────────────────────────────┘
                          │
                          ▼
              ┌───────────────────────┐
              │   Nodemailer / SMTP   │
              │  (Email Notifications)│
              └───────────────────────┘
```

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| Runtime | **Node.js v18+** | JavaScript server-side execution |
| Framework | **Express.js** | HTTP routing and middleware pipeline |
| Database | **MongoDB Atlas** | Cloud-hosted NoSQL document storage |
| ODM | **Mongoose** | Schema modeling and data validation |
| Authentication | **JSON Web Token (JWT)** | Stateless session management |
| Password Security | **bcrypt** | One-way password hashing with salt rounds |
| Cookie Handling | **cookie-parser** | Secure HTTP cookie parsing |
| Email | **Nodemailer** | SMTP-based transactional email delivery |
| Environment Config | **dotenv** | Secure environment variable management |
| API Testing | **Postman** | Endpoint testing and documentation |

---

## 📁 Project Structure

```
bankcore-api/
│
├── config/
│   └── db.js                   # MongoDB Atlas connection setup
│
├── controllers/
│   ├── auth.controller.js      # Register, Login, Logout logic
│   ├── account.controller.js   # Account creation, status checks
│   ├── transaction.controller.js  # Transaction execution and balance
│   └── idempotency.controller.js  # Duplicate request detection
│
├── middleware/
│   └── auth.middleware.js      # JWT verification & token blacklist check
│
├── models/
│   ├── User.model.js           # User schema (email regex, bcrypt hooks)
│   ├── Account.model.js        # Bank account schema
│   ├── Transaction.model.js    # Transaction state machine schema
│   ├── Ledger.model.js         # Double-entry ledger schema
│   └── Blacklist.model.js      # Invalidated JWT tokens
│
├── routes/
│   ├── auth.routes.js          # POST /register, POST /login, POST /logout
│   ├── account.routes.js       # POST /account, GET /account/:id
│   └── transaction.routes.js   # POST /transfer, GET /balance
│
├── utils/
│   └── sendEmail.js            # Nodemailer email utility function
│
├── .env                        # Environment variables (gitignored)
├── .env.example                # Environment variable template
├── server.js                   # Entry point — Express app bootstrap
└── package.json
```

---

## 🗄️ Database Schema Design

### User Model
```js
{
  name:     String,
  email:    String,  // validated via regex
  password: String,  // hashed with bcrypt (10 salt rounds)
  timestamps: true
}
```

### Account Model
```js
{
  userId:   ObjectId (ref: User),
  balance:  Number,  // derived via Ledger aggregation, not stored directly
  status:   enum ['active', 'suspended', 'closed'],
  timestamps: true
}
```

### Transaction Model
```js
{
  senderId:       ObjectId (ref: Account),
  receiverId:     ObjectId (ref: Account),
  amount:         Number,
  status:         enum ['pending', 'completed', 'failed'],
  idempotencyKey: String (unique),
  timestamps: true
}
```

### Ledger Model (Double-Entry)
```js
{
  transactionId: ObjectId (ref: Transaction),
  accountId:     ObjectId (ref: Account),
  type:          enum ['debit', 'credit'],
  amount:        Number,
  timestamps: true
}
```

### Blacklist Model
```js
{
  token:     String,
  createdAt: Date (TTL index for auto-expiry)
}
```

---

## 📡 API Reference

### Authentication

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | ❌ | Register a new user and send welcome email |
| `POST` | `/api/auth/login` | ❌ | Authenticate user, issue JWT via cookie |
| `POST` | `/api/auth/logout` | ✅ | Invalidate current JWT via blacklist |

#### `POST /api/auth/register`
```json
// Request Body
{
  "name": "Krish Shejwal",
  "email": "krish@example.com",
  "password": "SecurePass@123"
}

// Response 201
{
  "success": true,
  "message": "Registration successful. Welcome email sent."
}
```

#### `POST /api/auth/login`
```json
// Request Body
{
  "email": "krish@example.com",
  "password": "SecurePass@123"
}

// Response 200 — Sets HTTP-only cookie with JWT
{
  "success": true,
  "message": "Login successful",
  "token": "<JWT>"
}
```

---

### Account Management

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `POST` | `/api/account` | ✅ | Create a new bank account for authenticated user |
| `GET` | `/api/account/:id/status` | ✅ | Check account active/suspended status |
| `GET` | `/api/account/:id/balance` | ✅ | Fetch real-time balance via ledger aggregation |

---

### Transactions

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `POST` | `/api/transaction/transfer` | ✅ | Initiate fund transfer (idempotency validated) |
| `GET` | `/api/transaction/balance` | ✅ | Retrieve sender balance from ledger |

#### `POST /api/transaction/transfer`
```json
// Request Body
{
  "senderAccountId": "64f1...",
  "receiverAccountId": "64f2...",
  "amount": 500.00,
  "idempotencyKey": "txn_abc123xyz"
}

// Response 201
{
  "success": true,
  "message": "Transaction completed successfully.",
  "transactionId": "64f3..."
}
```

---

## 🔒 Security Design

This system applies multiple layers of security — reflecting how production financial systems operate.

**1. Password Hashing**
All user passwords are hashed using `bcrypt` with 10 salt rounds before being stored. Plain-text passwords never touch the database.

**2. JWT Authentication**
Tokens are signed with a secret key and delivered via `HttpOnly` cookies to prevent XSS-based token theft. Every protected route passes through the auth middleware before reaching the controller.

**3. Token Blacklisting**
On logout, the JWT is added to a MongoDB `Blacklist` collection. The auth middleware checks this list on every request, ensuring that compromised or logged-out tokens cannot be reused — effectively making JWTs stateful on invalidation.

**4. Idempotency Keys**
Each transaction request carries a unique `idempotencyKey`. Before processing, the system checks if this key has already been used. If so, it returns the original response without executing a duplicate transaction — critical for retry-safe financial APIs.

**5. Email Validation**
User emails are validated at the schema level using a custom regex pattern before any database operation occurs, preventing malformed data entry.

**6. Account Status Checks**
Before executing any transaction, the system verifies that both the sender and receiver accounts are `active`. Suspended or closed accounts are rejected at the controller level.

---

## 🔄 Transaction Flow

```
Client Request (POST /transfer)
         │
         ▼
  Auth Middleware ──── ❌ Invalid Token → 401 Unauthorized
         │
         ▼
  Idempotency Check ── ❌ Duplicate Key → 200 (Cached Response)
         │
         ▼
  Account Status Check
  (Sender + Receiver) ── ❌ Inactive Account → 400 Bad Request
         │
         ▼
  Derive Sender Balance
  (Ledger Aggregation Pipeline)
         │
         ▼
  Sufficient Funds? ─── ❌ No → 400 Insufficient Funds
         │
         ✅
         ▼
  Create Transaction (status: PENDING)
         │
         ▼
  Write Ledger Entries
  ┌──────────────────────────┐
  │  Sender  → DEBIT  -$500  │
  │  Receiver → CREDIT +$500 │
  └──────────────────────────┘
         │
         ▼
  Update Transaction (status: COMPLETED)
         │
         ▼
  Send Email Notifications
  (Sender + Receiver)
         │
         ▼
  Return 201 Success Response
```

---

## ⚙️ Getting Started

### Prerequisites

- Node.js v18 or above
- A MongoDB Atlas account (free tier works)
- An SMTP email account (Gmail or any provider)
- Postman (for API testing)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/bankcore-api.git
cd bankcore-api

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Fill in your values (see below)

# 4. Start the development server
npm run dev
```

### Environment Variables

Create a `.env` file in the root directory based on the template below:

```env
# Server
PORT=5000
NODE_ENV=development

# MongoDB
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/bankcore

# JWT
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRES_IN=7d

# Email (Nodemailer)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_FROM=BankCore <your_email@gmail.com>
```

> ⚠️ Never commit your `.env` file. It is included in `.gitignore` by default.

---

## 🧪 Testing with Postman

1. Import the provided Postman collection (link or file)
2. Set your base URL: `http://localhost:5000/api`
3. Use the **Register** endpoint to create a user
4. **Login** to receive a JWT cookie automatically
5. Test protected routes — the cookie is sent automatically by Postman
6. Use a unique `idempotencyKey` for each new transaction request

---

## 💡 Engineering Highlights

- **Aggregation Pipeline for Balance** — Rather than storing a mutable balance field (which creates race conditions), this system derives the account balance by aggregating all ledger entries. This mirrors how real banking cores operate.

- **Double-Entry Ledger** — Every fund transfer creates two ledger records: a debit on the sender and a credit on the receiver. This ensures the books always balance and every rupee is accounted for.

- **State Machine Transactions** — Transactions move through defined states (`pending → completed / failed`), making it easy to audit partial failures and implement retry logic.

- **Token Blacklist Pattern** — A pragmatic solution to JWT statelessness: rather than using refresh tokens, this system maintains an invalidation list — keeping the architecture simple without sacrificing logout security.

---

## 📬 Contact

**Krish Shejwal**
B.Tech Information Technology — A.P. Shah Institute of Technology, Mumbai

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/krish-shejwal/)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=flat-square&logo=github)](https://github.com/Krish-0p)

---

<div align="center">

*Built with precision and purpose — designed to impress, built to scale.*

⭐ If you found this project valuable, consider starring the repository.

</div>
