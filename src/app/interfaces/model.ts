export interface Model {
  name: string | null;
  type: string | null;
  description: string | null;
  note: string | null;
  is_active: boolean;
  manufacturer_uuid: string | null;
  uuid: string;
}
