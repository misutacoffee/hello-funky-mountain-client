export interface User {
  name: string;
  email: string | null;
  is_active: boolean;
  is_approved: boolean;
  uuid: string;
}
