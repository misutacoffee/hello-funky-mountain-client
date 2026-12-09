export interface Rental {
  name: string | null;
  start_date: string | null;
  end_date: string | null;
  return_date: string | null;
  description: string | null;
  is_complete: boolean;
  contract_uuid: string | null;
  uuid: string;
}
