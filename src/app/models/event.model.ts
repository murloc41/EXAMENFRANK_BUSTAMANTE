export interface EventItem {
  id: string;
  title: string;
  description?: string;
  location?: string;
  startDate: string;
  endDate?: string;
  isOnline?: boolean;
  remindersMinutes?: number[];
  tags?: string[];
  organizerId?: string;
  attending?: boolean;
  synced?: boolean;
  createdAt: string;
  updatedAt: string;
}
