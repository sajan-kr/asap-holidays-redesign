export interface SavedTripRecord {
  referenceId: string;
  destination: string;
  type: string;
  submittedAt: string;
  name: string;
  phone: string;
  email?: string;
  month?: string;
  duration?: string;
  travellers?: string;
  budget?: string;
  hotelTier?: string;
  notes?: string;
  reserveToken?: boolean;
}

const STORAGE_KEY = 'asap_saved_trips';

export function saveTripRecord(record: SavedTripRecord): void {
  try {
    const existing = getSavedTrips();
    const updated = [record, ...existing.filter((r) => r.referenceId !== record.referenceId)].slice(0, 25);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function getSavedTrips(): SavedTripRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
