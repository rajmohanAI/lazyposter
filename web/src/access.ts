import { doc, getDoc } from 'firebase/firestore';
import { db } from './firebase';

/**
 * The allowed account is enforced by Firestore and Storage security rules.
 * Reading /meta/ping succeeds only for that account, so it doubles as the
 * access check for the UI.
 */
export async function hasAccess(): Promise<boolean> {
  if (!db) return false;
  try {
    await getDoc(doc(db, 'meta', 'ping'));
    return true;
  } catch {
    return false;
  }
}
