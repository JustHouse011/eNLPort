# Frontend API Documentation

## Overview

This documentation describes the expected backend API surface for the eNL user dashboard frontend. The current codebase is primarily a static/mocked UI shell and does not contain active network requests in `src/`. The API contracts below are designed to match the frontend features and page flows.

## Current Frontend State

- The application currently stores authentication state in `localStorage` under `enl-authenticated`.
- Pages and components mostly use local state and hard-coded sample data.
- No `fetch`, `axios`, or other network request methods are present in the source files under `src/`.

## API Conventions

- Base URL: `https://api.enlbank.com` (example placeholder)
- Auth: `Authorization: Bearer <token>` or session cookie
- Content-Type: `application/json`
- All endpoints should return structured JSON
- Use standard HTTP response codes:
  - `200 OK` for successful GET/PUT/DELETE
  - `201 Created` for successful POST that creates resources
  - `400 Bad Request` for validation errors
  - `401 Unauthorized` for auth failures
  - `403 Forbidden` for unauthorized actions
  - `404 Not Found` for missing resources
  - `500 Internal Server Error` for backend failures

## Authentication

### POST /auth/login

- Description: Log in the user.
- Request body:
  ```json
  {
    "username": "user@example.com",
    "password": "supersecret"
  }
  ```
- Response body:
  ```json
  {
    "token": "eyJhbGci...",
    "user": {
      "id": "user_123",
      "firstName": "Bongani",
      "lastName": "Nombamba",
      "email": "bongani.nombamba@enlbank.com",
      "phone": "0830225068"
    }
  }
  ```

### POST /auth/logout

- Description: Log out the user.
- Request header: `Authorization: Bearer <token>`
- Response body:
  ```json
  {
    "message": "Logged out successfully"
  }
  ```

### POST /auth/forgot-password

- Description: Request password reset.
- Request body:
  ```json
  {
    "email": "user@example.com"
  }
  ```
- Response body:
  ```json
  {
    "message": "Password reset link sent"
  }
  ```

### POST /auth/reset-password

- Description: Reset password using token.
- Request body:
  ```json
  {
    "token": "reset-token",
    "newPassword": "newpassword123"
  }
  ```
- Response body:
  ```json
  {
    "message": "Password has been reset"
  }
  ```

## User Profile

### GET /users/me

- Description: Retrieve the authenticated user's profile.
- Response body:
  ```json
  {
    "id": "user_123",
    "firstName": "Bongani",
    "lastName": "Nombamba",
    "email": "bongani.nombamba@enlbank.com",
    "phone": "0830225068",
    "address": "123 Main Street, Sandton, Johannesburg, 2196",
    "dateOfBirth": "1985-09-27",
    "profileVisibility": "private",
    "notifications": {
      "email": true,
      "sms": true,
      "push": false
    }
  }
  ```

### PUT /users/me

- Description: Update user profile fields.
- Request body example:
  ```json
  {
    "firstName": "Bongani",
    "lastName": "Nombamba",
    "phone": "0830225068",
    "address": "123 Main Street, Sandton, Johannesburg, 2196",
    "profileVisibility": "private"
  }
  ```
- Response body: updated user object.

### PUT /users/me/password

- Description: Change user password.
- Request body:
  ```json
  {
    "currentPassword": "oldpass",
    "newPassword": "newpass123"
  }
  ```
- Response body:
  ```json
  {
    "message": "Password updated successfully"
  }
  ```

## Accounts

### GET /accounts

- Description: List user accounts.
- Response body:
  ```json
  [
    {
      "id": "acct_becha",
      "name": "Becha Account",
      "type": "Cheque Account",
      "currency": "ZAR",
      "balance": 32500.75,
      "availableBalance": 31850.75,
      "accountNumber": "1234567890",
      "branchCode": "123456"
    }
  ]
  ```

### GET /accounts/:accountId

- Description: Get account details.
- Response body: account object with balances and metadata.

## Transactions

### GET /transactions

- Description: List user transactions.
- Query parameters:
  - `accountId` (optional)
  - `type` (optional: `all`, `income`, `expense`, `transfer`, `pending`)
  - `startDate` / `endDate` (optional)
  - `search` (optional)
- Response body:
  ```json
  [
    {
      "id": "txn_001",
      "accountId": "acct_becha",
      "date": "2025-12-12",
      "description": "Incoming Transfer",
      "category": "Transfer",
      "amount": 2500.0,
      "currency": "ZAR",
      "isDebit": false,
      "balanceAfter": 32500.75,
      "reference": "Ref: BY"
    }
  ]
  ```

### GET /transactions/:transactionId

- Description: Get a single transaction detail.
- Response body: transaction object.

## Transfers

### POST /transfers

- Description: Initiate an account transfer.
- Request body:
  ```json
  {
    "fromAccountId": "acct_becha",
    "toAccountId": "acct_savings",
    "amount": 1500.0,
    "currency": "ZAR",
    "reference": "Monthly savings",
    "scheduledDate": "2026-07-01"
  }
  ```
- Response body:
  ```json
  {
    "transferId": "trf_123",
    "status": "pending",
    "otpRequired": true
  }
  ```

### POST /transfers/:transferId/confirm

- Description: Confirm a transfer using OTP.
- Request body:
  ```json
  {
    "otp": "1234"
  }
  ```
- Response body:
  ```json
  {
    "status": "completed",
    "message": "Transfer confirmed"
  }
  ```

## Payments

### POST /payments/beneficiaries

- Description: Create or pay an existing beneficiary.
- Request body:
  ```json
  {
    "beneficiaryName": "Nthabeleng Likotsi",
    "bank": "Capitec",
    "accountNumber": "1111222233",
    "branchCode": "250655",
    "amount": 450.0,
    "reference": "Ref: BY",
    "narration": "Subscription payment"
  }
  ```
- Response body: payment status.

### POST /payments/bills

- Description: Pay a biller.
- Request body:
  ```json
  {
    "billerName": "City Power",
    "accountNumber": "9876543210",
    "amount": 1200.0,
    "reference": "Invoice 1234"
  }
  ```

## Statements

### GET /statements

- Description: List available account statements.
- Query parameters:
  - `accountId`
  - `year`
  - `month`
- Response body:
  ```json
  [
    {
      "id": "stmt_2026_06",
      "accountId": "acct_becha",
      "periodStart": "2026-06-01",
      "periodEnd": "2026-06-30",
      "fileUrl": "https://cdn.enlbank.com/statements/stmt_2026_06.pdf"
    }
  ]
  ```

### POST /statements/request

- Description: Request a custom statement.
- Request body:
  ```json
  {
    "accountId": "acct_becha",
    "companyName": "Acme Ltd",
    "accountNumber": "1234567890",
    "startDate": "2026-01-01",
    "endDate": "2026-06-30"
  }
  ```

## Cards

### GET /cards

- Description: List user cards.
- Response body:
  ```json
  [
    {
      "id": "card_001",
      "type": "Debit",
      "status": "active",
      "last4": "4321",
      "expiryMonth": 12,
      "expiryYear": 2028,
      "limit": 20000,
      "currency": "ZAR"
    }
  ]
  ```

### POST /cards/order

- Description: Order a new card.
- Request body:
  ```json
  {
    "cardType": "Debit",
    "deliveryAddress": "123 Main Street, Sandton",
    "cardName": "Primary Debit Card"
  }
  ```

### POST /cards/:cardId/block

- Description: Block a card.
- Response body:
  ```json
  {
    "status": "blocked",
    "message": "Card has been blocked"
  }
  ```

### POST /cards/:cardId/pin

- Description: Change card PIN.
- Request body:
  ```json
  {
    "newPin": "1234"
  }
  ```

## PayShap / Mobile Payment Flow

### POST /pay-shap/register

- Description: Register a mobile number as ShapID.
- Request body:
  ```json
  {
    "mobileNumber": "+27830000000"
  }
  ```

### POST /pay-shap/send

- Description: Send money via ShapID/mobile number.
- Request body:
  ```json
  {
    "recipientNumber": "+27830000001",
    "amount": 250.0,
    "currency": "ZAR",
    "reference": "ShapPay"
  }
  ```

### POST /pay-shap/request

- Description: Request payment from another ShapID user.
- Request body:
  ```json
  {
    "payerNumber": "+27830000002",
    "amount": 500.0,
    "description": "Lunch reimbursement"
  }
  ```

## Scan-to-Pay / QR Payment

### POST /scan-to-pay

- Description: Complete a payment using QR scan data.
- Request body:
  ```json
  {
    "accountId": "acct_becha",
    "qrCodeData": "<scanned-qr-data>",
    "amount": 345.0
  }
  ```

## Goals

### GET /goals

- Description: List savings goals.
- Response body:
  ```json
  [
    {
      "id": "goal_001",
      "title": "Emergency Fund",
      "targetAmount": 15000,
      "currentAmount": 6000,
      "status": "active",
      "dueDate": "2026-12-31"
    }
  ]
  ```

### POST /goals

- Description: Create a new savings goal.
- Request body:
  ```json
  {
    "title": "Vacation",
    "targetAmount": 12000,
    "targetDate": "2027-06-30"
  }
  ```

### PUT /goals/:goalId

- Description: Update an existing goal.
- Request body: fields to update.

### DELETE /goals/:goalId

- Description: Delete a savings goal.

## AI / Insights Features

### POST /ai/insights

- Description: Generate AI-powered account insights.
- Request body:
  ```json
  {
    "transactions": [ ... ]
  }
  ```
- Response body:
  ```json
  {
    "insights": [
      {
        "title": "Recurring subscription found",
        "text": "You have a recurring Netflix payment of R349 every month."
      }
    ]
  }
  ```

### POST /ai/spending

- Description: Get spending analysis.
- Response body: spending categories and trends.

### POST /ai/subscriptions

- Description: Detect recurring subscriptions.
- Response body: subscription summary.

### POST /ai/affordability

- Description: Assess purchase affordability.
- Request body:
  ```json
  {
    "price": 12999,
    "currentBalance": 62000,
    "monthlyIncome": 35000,
    "monthlyExpenses": 18000
  }
  ```
- Response body:
  ```json
  {
    "affordable": true,
    "recommendation": "This purchase is affordable based on your current income."
  }
  ```

## Data Models

### User

- `id`
- `firstName`
- `lastName`
- `email`
- `phone`
- `address`
- `dateOfBirth`
- `profileVisibility`
- `notifications`

### Account

- `id`
- `name`
- `type`
- `currency`
- `balance`
- `availableBalance`
- `accountNumber`
- `branchCode`

### Transaction

- `id`
- `accountId`
- `date`
- `description`
- `category`
- `amount`
- `currency`
- `isDebit`
- `balanceAfter`
- `reference`

### Payment

- `id`
- `fromAccountId`
- `toAccountId`
- `amount`
- `currency`
- `reference`
- `status`
- `scheduledDate`

### Card

- `id`
- `type`
- `status`
- `last4`
- `expiryMonth`
- `expiryYear`
- `limit`
- `currency`

### Goal

- `id`
- `title`
- `targetAmount`
- `currentAmount`
- `status`
- `dueDate`

## Frontend Integration Notes

- Replace hard-coded arrays and page state with network calls to the endpoints above.
- Use authentication state to guard protected routes and fetch user-specific data.
- Persist the login token in secure storage and attach it to subsequent requests.
- Use standard error handling for API failures and show friendly messages in the UI.

## Example Fetch Pattern

```ts
const response = await fetch('https://api.enlbank.com/accounts', {
  headers: {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
});

if (!response.ok) {
  throw new Error('API request failed');
}

const accounts = await response.json();
```

## Suggested Next Steps

1. Add a network service or API client in `src/api/`.
2. Wire authentication into `src/app/context/AuthContext.tsx`.
3. Connect each page to the relevant backend endpoint.
4. Replace mock UI data with real backend responses.

---

This file is meant as a frontend API contract and a guideline to implement backend integration for the existing eNL user dashboard UI.
