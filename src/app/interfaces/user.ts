export interface User {
  name: string | null;
  email: string | null;
  is_active: boolean;
  is_approved: boolean;
  uuid: string;
}
