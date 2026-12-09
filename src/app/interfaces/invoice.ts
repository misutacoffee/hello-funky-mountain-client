export interface Invoice {
  title: string | null;
  purchase_order_number: string | null; 
  invoice_date: string | null; 
  sub_total: string | null;
  tax: string | null; 
  total: string | null;
  status: string | null;
  due_date: string | null;
  paid_date: string | null; 
  rental_uuid: string | null;
  contract_uuid: string | null; 
  user_uuid: string | null;
  uuid: string;
}
