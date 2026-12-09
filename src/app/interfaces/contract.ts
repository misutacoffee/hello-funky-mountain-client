export interface Contract {
  name: string | null;
  display_name: string | null;
  phone: string | null; 
  email: string | null;
  primary_address: string | null;
  secondary_address: string | null;
  tertiary_address: string | null;
  city: string | null;
  state: string | null;
  zip: string | null;
  website: string | null;
  description: string | null;
  note: string | null;
  is_active: boolean;
  user_uuid: string | null;
  uuid: string;
}
