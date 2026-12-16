import { Service, inject, computed } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { v4 as uuid } from 'uuid';
import { ApiService } from './api.service';
import { AuthService } from './auth.service';
import { Equipment } from '../interfaces/equipment';

@Service()
export class EquipmentService {
  private apiServ = inject(ApiService);
  private authServ = inject(AuthService);
  user = computed(() => this.authServ.user());

  filterEquipment(equipment:any, filterOptions:any){
    let filtered:any = equipment?.sort((a:Equipment, b:Equipment) => a.name.localeCompare(b.name));
    if(filterOptions?.activeOnly){
      filtered = filtered?.filter((equipment:any) => equipment?.is_active);
    }
    return filtered
  }

  selectEquipment(equipment:any[], array:any){
    equipment?.sort((a:any, b:any) => a?.name?.localeCompare(b?.name))?.forEach((equipment:any) => {
      const selected:any = array?.find((item:any) => item?.equipment_uuid === equipment?.uuid);
      if(selected){
        equipment.isSelected = true;
      }else{
        equipment.isSelected = false;
      }
    });
    return equipment
  }

  createNew(): Equipment{
    return {
      name: '',
      serial_number: null,
      type: null,
      description: null,
      note: null,
      rental_rate: null,
      rental_unit: null,
      status: null, 
      is_active: true,
      user_uuid: this.user()?.uuid ?? null,
      manufacturer_model_uuid: null,
      uuid: uuid(), 
    }
  }

  buildForm(equipment:Equipment){
    return new FormGroup({
      name: new FormControl(equipment?.name, [Validators.required]),
      serial_number: new FormControl(equipment?.serial_number),
      type: new FormControl(equipment?.type),
      description: new FormControl(equipment?.description),
      note: new FormControl(equipment?.note),
      rental_rate: new FormControl(equipment?.rental_rate),
      rental_unit: new FormControl(equipment?.rental_unit),
      status: new FormControl(equipment?.status),
      is_active: new FormControl(equipment?.is_active ?? true, [Validators.required]),
      user_uuid: new FormControl(equipment?.user_uuid, [Validators.required]),
      manufacturer_model_uuid: new FormControl(equipment?.manufacturer_model_uuid, [Validators.required]),
      uuid: new FormControl(equipment?.uuid, [Validators.required]),
    }); 
  }

  async index() {
    return new Promise((resolve, reject) => {
      this.apiServ.get('equipment').subscribe({
        next: (results:any) => {
          resolve(results);
        }, 
        error: (error:any) => {
          reject(error);
        }
      });
    });
  }

  async show(uuid: string) {
    return new Promise((resolve, reject) => {
      this.apiServ.get(`equipment/${uuid}`).subscribe({
        next: (results:any) => {
          resolve(results);
        }, 
        error: (error:any) => {
          reject(error);
        }
      });
    });
  }

  async create(){
    return new Promise((resolve, reject) => {
      this.apiServ.get('equipment/create').subscribe({
        next: (results:any) => {
          resolve(results);
        }, 
        error: (error:any) => {
          reject(error);
        }
      });
    });
  }

  async edit(uuid:string){
    return new Promise((resolve, reject) => {
      this.apiServ.get(`equipment/${uuid}/edit`).subscribe({
        next: (results:any) => {
          resolve(results);
        }, 
        error: (error:any) => {
          reject(error);
        }
      });
    });
  }

  async store(equipment:any){
    return new Promise((resolve, reject) => {
      this.apiServ.post('equipment', equipment).subscribe({
        next: (results:any) => {
          resolve(results);
        }, 
        error: (error:any) => {
          reject(error);
        }
      });
    });
  }

  async update(equipment:any){
    return new Promise((resolve, reject) => {
      this.apiServ.put(`equipment/${equipment?.uuid}`, equipment).subscribe({
        next: (results:any) => {
          resolve(results);
        }, 
        error: (error:any) => {
          reject(error);
        }
      });
    });
  }

  async delete(uuid:string){
    return new Promise((resolve, reject) => {
      this.apiServ.delete(`equipment/${uuid}`).subscribe({
        next: (results:any) => {
          resolve(results);
        }, 
        error: (results:any) => {
          resolve(results?.error);
          reject(results);
        }
      });
    });
  }

}
