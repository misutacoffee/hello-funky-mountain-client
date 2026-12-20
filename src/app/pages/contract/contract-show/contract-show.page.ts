import { Component, OnInit, inject, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonBreadcrumb, IonButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCol, IonContent, IonGrid, IonHeader, IonIcon, IonItem, IonLabel, IonList, IonNote, IonRow, IonText, IonTitle, IonToolbar } from '@ionic/angular';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContractService } from '../../../services/contract.service';
import { CaretDownPopoverComponent } from '../../../components/caret-down-popover/caret-down-popover.component';
import { AlertService } from '../../../services/alert.service';
import { ToastService } from '../../../services/toast.service';
import { EllipsisVerticalPopoverComponent } from '../../../components/ellipsis-vertical-popover/ellipsis-vertical-popover.component';
import { NavService } from '../../../services/nav.service';
import { InvoiceService } from '../../../services/invoice.service';
import { addIcons } from 'ionicons';
import { chevronForwardOutline, downloadOutline } from 'ionicons/icons';
import { RentalService } from '../../../services/rental.service';

@Component({
  selector: 'app-contract-show',
  templateUrl: './contract-show.page.html',
  styleUrls: ['./contract-show.page.scss'],
  imports: [
    CommonModule, FormsModule, BreadcrumbsComponent, RouterLink, CaretDownPopoverComponent, 
    IonContent, IonHeader, IonTitle, IonToolbar, IonBreadcrumb, IonGrid, IonRow, IonCol, 
    IonCard, IonCardContent, IonList, IonItem, IonLabel, IonText, IonNote, IonIcon, IonButtons, 
    IonButton, EllipsisVerticalPopoverComponent, IonCardHeader, IonCardTitle, IonCardSubtitle, 
  ]
})
export class ContractShowPage implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  private contractServ = inject(ContractService);
  private invoiceServ = inject(InvoiceService);
  private rentalServ = inject(RentalService);
  private alert = inject(AlertService);
  private toast = inject(ToastService);
  private navServ = inject(NavService);

  data = signal<any>(null);
  contract = computed(() => this.data()?.contract);
  rentals = computed(() => this.data()?.rentals);
  invoices = computed(() => this.data()?.invoices);
  constructor() { 
    addIcons({downloadOutline, chevronForwardOutline});
  }

  ngOnInit() {
  }

  async ionViewWillEnter(){
    const uuid:any = this.activatedRoute.snapshot.paramMap.get('uuid');
    const data = await this.contractServ.show(uuid);
    this.data.set(data);
  }

  async delete(contract:any){
    const ok:any = await this.alert.present(`Delete ${contract?.name} as a contract?`, "Would you like to delete this contract? This action can not be undone.");
    if(ok){
      const results:any = await this.contractServ.delete(contract?.uuid);
      if(results?.success){
        this.toast.present(results?.message || "Contract successfully deleted.");
        this.navServ.back();
      }else{
        this.toast.present("An error has occurred.");
      }
    }
  }

  async deleteInvoice(invoice:any){
    const ok:any = await this.alert.present(
      `Delete ${invoice?.id || 'Unlinked Invoice'}`, 
      "Are you sure you want to delete this invoice? This action can not be undone."
    );
    if(ok){
      const results:any = await this.invoiceServ.delete(invoice?.uuid);
      if(results?.success){
        this.toast.present(results?.message || "Invoice successfully deleted from the database.");
        const filtered:any = this.invoices()?.filter((m:any) => m?.uuid !== invoice?.uuid);
        this.data.set({...this.data(), invoices: filtered});
      }
    }
  }

  async deleteRental(rental:any){
    const ok:any = await this.alert.present(
      `Delete ${rental?.id || 'Unlinked Rental'}`, 
      "Are you sure you want to delete this rental? This action can not be undone."
    );
    if(ok){
      const results:any = await this.rentalServ.delete(rental?.uuid);
      if(results?.success){
        this.toast.present(results?.message || "Rental successfully deleted from the database.");
        const filtered:any = this.rentals()?.filter((m:any) => m?.uuid !== rental?.uuid);
        this.data.set({...this.data(), rentals: filtered});
      }
    }
  }

  downloadPdf(invoice:any){
    this.invoiceServ.download(invoice);
  }

}
