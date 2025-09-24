import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

// Initialize Firebase Admin
admin.initializeApp();
const db = admin.firestore();

// Import individual function modules
export { calculateDailyMetrics, calculateWeeklyMetrics } from './aggregations';
export { cleanupOldData } from './cleanup';
export { generateReports } from './reports';