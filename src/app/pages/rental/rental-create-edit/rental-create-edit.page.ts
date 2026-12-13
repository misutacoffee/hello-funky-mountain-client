import { Component, OnInit, inject, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonBreadcrumb, IonButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCheckbox, IonCol, IonContent, IonGrid, IonHeader, IonIcon, IonInput, IonItem, IonLabel, IonList, IonNote, IonRow, IonSelect, IonSelectOption, IonText, IonTextarea, IonTitle, IonToolbar } from '@ionic/angular';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ToastService } from '../../../services/toast.service';
import { RentalService } from '../../../services/rental.service';
import { addIcons } from 'ionicons';
import { addOutline, closeOutline } from 'ionicons/icons';
import { CreateContractModalComponent } from '../../../components/contract/create-contract-modal/create-contract-modal.component';
import { NavService } from '../../../services/nav.service';
import { EllipsisVerticalPopoverComponent } from '../../../components/ellipsis-vertical-popover/ellipsis-vertical-popover.component';
import { AlertService } from '../../../services/alert.service';
import { RentalEquipmentService } from '../../../services/rental-equipment.service';
import { CaretDownPopoverComponent } from '../../../components/caret-down-popover/caret-down-popover.component';
import { EquipmentSelectModalComponent } from '../../../components/equipment/equipment-select-modal/equipment-select-modal.component';
import { v4 as uuid } from 'uuid';
import { MaskitoDirective } from '@maskito/angular';
import { MaskitoOptions } from '@maskito/core';
import {maskitoCaretGuard, maskitoNumber } from '@maskito/kit';

@Component({
  selector: 'app-rental-create-edit',
  templateUrl: './rental-create-edit.page.html',
  styleUrls: ['./rental-create-edit.page.scss'],
  imports: [
    CommonModule, FormsModule, BreadcrumbsComponent, ReactiveFormsModule, RouterLink, 
    IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, IonItem, IonTitle, 
    IonCard, IonCardContent, IonList, IonButtons, IonButton, IonIcon, IonLabel, IonNote, IonText, 
    IonInput, IonCheckbox, IonTextarea, IonSelect, IonSelectOption, IonBreadcrumb, 
    CreateContractModalComponent, EllipsisVerticalPopoverComponent, CaretDownPopoverComponent, 
    EquipmentSelectModalComponent, IonCardHeader, IonCardTitle, IonCardSubtitle, MaskitoDirective, 
  ]
})
export class RentalCreateEditPage implements OnInit {

  numberOptions = maskitoNumber({
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    decimalSeparator: '.',
    min: 0,
    prefix: '$',
    thousandSeparator: ',',
});

readonly currencyMaskOptions: MaskitoOptions = {
  ...this.numberOptions,
  plugins: [
    ...this.numberOptions.plugins,
  ], 
}

  readonly cardMaskOptions: MaskitoOptions = {
    mask: [
      /\d/, /\d/, /\d/, /\d/, ' ',
      /\d/, /\d/, /\d/, /\d/, ' ',
      /\d/, /\d/, /\d/, /\d/, ' ',
      /\d/, /\d/, /\d/, /\d/
    ],
  };

  private activatedRoute = inject(ActivatedRoute);
  private rentalServ = inject(RentalService);
  private rentalEquipmentServ = inject(RentalEquipmentService);
  private toast = inject(ToastService);
  private navServ = inject(NavService);
  private alert = inject(AlertService);

  uuid:any;
  contractUuid:any;
  contractModalTrigger:string = uuid();
  equipmentModalTrigger:string = uuid();

  isLoading = signal<boolean>(false);
  data = signal<any>(null);

  contract = signal<any>(null);
  contracts = signal<any>(null);
  equipment = signal<any>(null);
  rental = signal<any>(null);
  rentalEquipment = signal<any>([]);

  form = computed<FormGroup>(() => this.rentalServ.buildForm(this.rental(), this.rentalEquipment()));
  get rentalEquipmentForm():FormArray{
    return this.form()?.get('rental_equipment') as FormArray;
  }

  selectedContract = signal<any>(null);

  constructor() { 
    addIcons({addOutline, closeOutline});
    effect(() => {
      if(this.isLoading() && this.data()){
        this.contract.set(this.data()?.contract || null);
        this.contracts.set(this.data()?.contracts || []);
        this.equipment.set(this.data()?.equipment || []);
        this.rental.set(this.data()?.rental || null);
        this.rentalEquipment.set(this.data()?.rentalEquipment || []);
        this.isLoading.set(false);
      }
      if(this.contract()){
        this.selectedContract.set(this.contract());
        this.form()?.patchValue({contract_uuid: this.contract()?.uuid || null});
      }
    });
  }

  ngOnInit() {
  }

  async ionViewWillEnter(){
    this.isLoading.set(true);
    this.uuid = this.activatedRoute.snapshot.paramMap.get('uuid') as unknown as string;
    this.contractUuid = this.activatedRoute.snapshot.paramMap.get('contract_uuid') as unknown as string;
    const data:any = this.uuid ? await this.rentalServ.edit(this.uuid) : await this.rentalServ.create();
    this.data.set(data);
    if(!this.uuid && this.contractUuid){
      this.rental.set({...this.rental(), contract_uuid: this.contractUuid});
    }
  }

  getEquipment(equipmentUuid:any){
    return this.equipment()?.find((equipment:any) => equipment?.uuid == equipmentUuid);
  }

  onEquipmentSelectDismiss(event:any){
    // TO DO 
    // the equipment dismissal handler treats a cancellation with null data as an empty confirmed selection.
    // cancel clears the selection on a new rental; existing items reappear after saving because server-side removal also fails.
    // return without changing state unless event.detail.role equals confirm.
    // changing equipment recreates the FormGroup from model signals that do not contain unsaved input 
    // keep one form instance and patch the selected relationship or update its FormArray in place
    const uuids = event?.detail?.data || [];
    const selection:any = this.equipment()?.filter((equipment:any) => uuids.includes(equipment?.uuid)) || [];
    const rentalEquipment:any = selection?.map((equipment:any) => {
      const match = this.rentalEquipment()?.find((re:any) => re?.equipment_uuid == equipment?.uuid);
      return match || this.rentalEquipmentServ.createNew({rental_uuid: this.rental()?.uuid, equipment_uuid: equipment?.uuid});
    });
    this.rentalEquipment.set(rentalEquipment);
  }

  onContractSelectChange(event:any){
    // TO DO 
    // changing contract recreates the FormGroup from model signals that do not contain unsaved input 
    // keep one form instance and patch the selected relationship or update its FormArray in place
    const contractUuid:any = event?.detail?.value || null;
    if(contractUuid){
      const contract:any = this.contracts()?.find((contract:any) => contract?.uuid == contractUuid);
      this.selectedContract.set(contract || null);
      this.rental.set({...this.rental(), contract_uuid: contractUuid || null});
    }else{
      this.clearContract();
    }
  }

  clearContract(){
      this.selectedContract.set(null);
      this.rental.set({...this.rental(), contract_uuid: null});
  }

  async delete(rental:any){
    const ok:any = await this.alert.present(
      `Delete ${rental?.id || 'Unlinked Rental'}?`, 
      "Are you sure you want to delete this rental? This action can not be undone.", 
    );
    if(ok){
      const results:any = await this.rentalServ.delete(rental?.uuid);
      if(results?.success){
        this.toast.present(results?.message || "Rental successfully deleted from the database.");
        this.navServ.back();
      }else{
        this.toast.present(results?.error || "An error has occurred.");
      }
    }
  }

  cancel(){
    this.navServ.back();
  }

  async onSubmit(){
    if(this.form()?.valid){
      const rental:any = this.form()?.value;
      const results:any = this.uuid ? await this.rentalServ.update(rental) : await this.rentalServ.store(rental);
      if(results?.success){
        this.toast.present(results?.message || `Rental successfully ${this.uuid ? 'updated' : 'stored'} to the database.`);
        this.navServ.back();
      }else{
        this.toast.present(results?.message || "An error has occurred.");
      }
    }else{
      this.toast.present("Please complete the form to continue.");
    }
  }

}
