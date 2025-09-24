import { Firestore } from 'firebase-admin/firestore';
import { Auth } from 'firebase-admin/auth';
import { Firestore as ClientFirestore } from 'firebase/firestore';
import { Auth as ClientAuth } from 'firebase/auth';

// Server-side Firebase types
export interface FirebaseAdmin {
  db: Firestore;
  auth: Auth;
}

// Client-side Firebase types
export interface FirebaseClient {
  db: ClientFirestore;
  auth: ClientAuth;
}

// Firebase configuration types
export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

export interface FirebaseAdminConfig {
  projectId: string;
  clientEmail: string;
  privateKey: string;
}