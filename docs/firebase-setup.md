# Firebase Setup Guide

This guide explains how to configure Firebase for the Simonkey Dashboard.

## Prerequisites

1. Firebase project created (simonkey-5c78f)
2. Firebase Admin SDK service account created
3. Firebase web app configured

## Configuration Files

### Server-side (Admin SDK)
- **File**: `src/lib/firebase-admin.ts`
- **Purpose**: Server-side operations, API routes, data fetching
- **Environment Variables**:
  - `FIREBASE_PROJECT_ID`
  - `FIREBASE_CLIENT_EMAIL`
  - `FIREBASE_PRIVATE_KEY`

### Client-side (Web SDK)
- **File**: `src/lib/firebase.ts`
- **Purpose**: Client-side authentication, real-time updates
- **Environment Variables**:
  - `NEXT_PUBLIC_FIREBASE_API_KEY`
  - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
  - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
  - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
  - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
  - `NEXT_PUBLIC_FIREBASE_APP_ID`

## Environment Variables Setup

1. Copy the example file:
```bash
cp .env.local.example .env.local
```

2. Get Firebase Admin SDK credentials:
   - Go to Firebase Console → Project Settings → Service Accounts
   - Generate new private key
   - Use the downloaded JSON file values

3. Get Firebase Web App credentials:
   - Go to Firebase Console → Project Settings → General
   - Find your web app configuration
   - Copy the config object values

4. Fill in `.env.local` with your actual values

## Usage Examples

### Server-side (API routes, server components)
```typescript
import { db, auth } from '@/lib/firebase-admin';

// Query Firestore
const snapshot = await db.collection('users').get();

// Verify auth token
const decodedToken = await auth.verifyIdToken(token);
```

### Client-side (React components)
```typescript
import { db, auth } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';

// Query Firestore
const querySnapshot = await getDocs(collection(db, 'users'));

// Authentication
import { signInWithEmailAndPassword } from 'firebase/auth';
await signInWithEmailAndPassword(auth, email, password);
```

## Security Notes

- Never commit `.env.local` to version control
- Admin SDK credentials should only be used server-side
- Client SDK credentials with `NEXT_PUBLIC_` prefix are exposed to browsers
- Configure Firestore security rules appropriately
- Use Firebase Authentication for user authorization