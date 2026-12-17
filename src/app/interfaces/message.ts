export interface Message {
  title: string;
  body: string | null;
  sent_date: string | null;
  archived_date: string | null;
  deleted_date: boolean;
  marked_as_read: string;
  sent_by_uuid: string;
  sent_to_uuid: string;
  uuid: string;
}
