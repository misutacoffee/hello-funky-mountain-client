import { Component, OnInit, inject, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonBreadcrumb, IonButton, IonButtons, IonCard, IonCardContent, IonCheckbox, IonCol, IonContent, IonGrid, IonHeader, IonIcon, IonInput, IonItem, IonLabel, IonList, IonNote, IonRow, IonSelect, IonSelectOption, IonText, IonTextarea, IonTitle, IonToolbar } from '@ionic/angular';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ToastService } from '../../../services/toast.service';
import { InvoiceService } from '../../../services/invoice.service';
import { NavService } from '../../../services/nav.service';
import { addIcons } from 'ionicons';
import { addOutline, closeOutline } from 'ionicons/icons';
import { MaskitoService } from '../../../services/maskito.service';
import { MaskitoDirective } from '@maskito/angular';

@Component({
  selector: 'app-invoice-create-edit',
  templateUrl: './invoice-create-edit.page.html',
  styleUrls: ['./invoice-create-edit.page.scss'],
  imports: [
    CommonModule, FormsModule, BreadcrumbsComponent, ReactiveFormsModule, RouterLink, 
    IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, IonItem, IonTitle, 
    IonCard, IonCardContent, IonList, IonButtons, IonButton, IonIcon, IonLabel, IonNote, IonText, 
    IonInput, IonCheckbox, IonTextarea, IonSelect, IonSelectOption, IonBreadcrumb, 
    MaskitoDirective, 
  ]
})
export class InvoiceCreateEditPage implements OnInit {

  private activatedRoute = inject(ActivatedRoute);
  private invoiceServ = inject(InvoiceService);
  private toast = inject(ToastService);
  private navServ = inject(NavService);
  private maskitoServ = inject(MaskitoService);
  currencyMask = this.maskitoServ.currencyMaskOptions;

  uuid:any;
  contractUuid:any;
  rentalUuid:any;

  data = signal<any>(null);

  contract = computed(() => this.data()?.contract);
  contracts = computed(() => this.data()?.contracts);
  invoice = computed(() => this.data()?.invoice);
  rental = computed(() => this.data()?.rental);
  rentals = computed(() => this.data()?.rentals);

  form = computed<FormGroup>(() => this.invoiceServ.buildForm(this.invoice()));
  errors = signal<any>(null);

  selectedContract = signal<any>(null);
  selectedRental = signal<any>(null);
  selectedContractUuid = computed(() => this.selectedContract()?.uuid ?? null);
  selectedRentalUuid = computed(() => this.selectedRental()?.uuid ?? null);
  filteredRentals = signal<any>(null); // based on which contract is selected 

  // TO DO 
  // look up the selection in rentals(), not contracts(), so selecting an existing rental populates selectedRental

  constructor() { 
    addIcons({addOutline, closeOutline});
    effect(() => {
      if(this.contract()){
        this.selectedContract.set(this.contract());
        this.form()?.patchValue({contract_uuid: this.contract()?.uuid || null});
      }
      if(this.rental()){
        this.selectedRental.set(this.rental());
        this.form()?.patchValue({rental_uuid: this.rental()?.uuid || null});
      }
      if(this.selectedContract()){
        this.filteredRentals.set(this.rentals()?.filter((rental:any) => rental?.contract_uuid == this.selectedContract()?.uuid));
      }else{
        this.filteredRentals.set(this.rentals());
      }
    });
  }

  ngOnInit() {
  }

  async ionViewWillEnter(){
    this.uuid = this.activatedRoute.snapshot.paramMap.get('uuid');
    this.contractUuid = this.activatedRoute.snapshot.paramMap.get('contract_uuid');
    this.rentalUuid = this.activatedRoute.snapshot.paramMap.get('rental_uuid');
    let promise:any = this.invoiceServ.create();
    if(this.uuid){
      promise = this.invoiceServ.edit(this.uuid);
    }else if(this.contractUuid){
      promise = this.invoiceServ.createByContract(this.contractUuid);
    }else if(this.rentalUuid){
      promise = this.invoiceServ.createByRental(this.rentalUuid);
    }
    const data:any = await promise;
    this.data.set(data);
  }

  clearSelectedContract(){
    this.selectedContract.set(null);
    this.form()?.patchValue({contract_uuid: null});
  }

  clearSelectedRental(){
    this.selectedRental.set(null);
    this.form()?.patchValue({rental_uuid: null});
  }

  onContractSelectChange(event:any){
    const contractUuid:any = event?.detail?.value;
    const contract = this.contracts()?.find((contract:any) => contract.uuid === contractUuid);
    this.selectedContract.set(contract || null);
    this.form()?.patchValue({contract_uuid: contract?.uuid})
    if(this.selectedRental() && this.selectedRental()?.contract_uuid !== contract?.uuid){
      this.selectedRental.set(null);
      this.form()?.patchValue({
        rental_uuid: null, 
      });
    }
  }

  onRentalSelectChange(event:any){
    const uuid:any = event?.detail?.value;
    const rental = this.rentals()?.find((rental:any) => rental?.uuid == uuid);
    const contract = this.contracts()?.find((contract:any) => contract?.uuid === rental?.contract_uuid);
    this.selectedRental.set(rental || null);
    this.selectedContract.set(contract || null);
    this.form()?.patchValue({
      rental_uuid: this.selectedRental()?.uuid || null, 
      contract_uuid: this.selectedContract()?.uuid || null, 
    });
  }

  async onSubmit(){
    if(this.form()?.valid){
      const invoice = {
        ...this.form()?.value, 
        sub_total: this.maskitoServ.currencyToNumber(this.form()?.get('sub_total')?.value), 
        tax: this.maskitoServ.currencyToNumber(this.form()?.get('tax')?.value), 
        total: this.maskitoServ.currencyToNumber(this.form()?.get('total')?.value), 
      };
      const results:any = this.uuid ? await this.invoiceServ.update(invoice) : await this.invoiceServ.store(invoice);
      if(results?.success){
        this.toast.present(results?.message ?? `Invoice successfully ${this.uuid ? 'updated' : 'stored'} to the database.`);
        this.navServ.back();
      }else if(results?.error){
        const error:any = results?.error;
        this.errors.set(error?.errors);
        this.toast.present(error?.message ?? "An error has occurred.");
      }else{
        this.toast.present(results?.message ?? "An error has occurred.");
      }
    }else{
      this.toast.present("Please complete the form to continue.");
    }
  }

  cancel(){
    this.navServ.back();
  }

}
