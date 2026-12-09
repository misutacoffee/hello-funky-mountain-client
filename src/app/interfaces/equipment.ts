export interface Equipment {
  name: string | null;
  serial_number: string | null;
  type: string | null; 
  description: string | null;
  note: string | null; 
  rental_rate: string | null;
  rental_unit: string | null;
  status: string | null;
  is_active: boolean;
  user_uuid: string | null;
  manufacturer_model_uuid: string | null;
  uuid: string; 
}

export interface EquipmentSelect extends Equipment {
  isSelected: boolean;
}
