export interface Notification {
  url: string; // not sure if this is needed 
  title: string;
  description: string | null;
  read_date: string | null;
  dismissed_date: boolean;
  is_read: string;
  user_uuid: string;
  uuid: string;
}
