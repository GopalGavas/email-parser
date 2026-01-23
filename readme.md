# Email Parser & Ingestion Service

A Node.js-based email parser service that reads incoming emails from a Gmail inbox using IMAP, extracts key details (subject, body, sender, timestamps), stores them in MongoDB, and exposes APIs to fetch parsed emails. A minimal React UI is provided to view the parsed emails.

---

## 📌 Objective

Build an email parser & ingestion service that:

- Reads email subject and body when a new email is received
- Stores extracted data in a database
- Exposes APIs to fetch parsed emails
- Provides a minimal UI to view emails

---

## 🧩 Functional Requirements

### 1️⃣ Email Ingestion (Mandatory)

This project uses **Option A: Direct Email Reading (IMAP)**:

- Uses IMAP to connect to Gmail inbox
- Parses:
  - Subject
  - Body (plain text preferred)
  - Sender email
  - Received timestamp
- Stores parsed data in MongoDB
- Keeps connection alive to parse new emails automatically (no server restart needed)

---

### 2️⃣ Backend (Node.js)

APIs implemented:

#### POST `/api/emails`

Accepts email data (subject, body, sender, received_at)

**Request Body Example**

```json
{
  "subject": "Test Email",
  "body": "This is a test email body",
  "sender": "test@example.com",
  "received_at": "2026-01-23T10:00:00.000Z"
}
```

#### GET `/api/emails`

Returns list of parsed emails with pagination support

Query Parameters

page (default: 1)

limit (default: 10)

#### GET `/api/emails/:id`

Returns a single email record by ID

## 🚀 Setup Instructions

### 1️⃣ Clone repository

```bash
git clone <YOUR_REPO_LINK>
cd email-parser
```

### 2️⃣ Install dependencies

#### Backend Setup

```bash
cd server
npm install
```

### 3️⃣ Create .env file

```
PORT=3000
MONGO_URI=<YOUR_MONGO_URI>

GMAIL_USER=<YOUR_GMAIL_ADDRESS>
GMAIL_APP_PASSWORD=<YOUR_GMAIL_APP_PASSWORD>
```

### 4️⃣ Start backend server

```bash
npm run dev
```

#### Frontend Setup

### 5️⃣ Install dependencies

```bash
cd client
npm install
```

### 6️⃣ Start React UI

```bash
npm run dev
```
