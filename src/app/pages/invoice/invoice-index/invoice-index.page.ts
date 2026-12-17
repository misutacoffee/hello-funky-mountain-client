import { Component, OnInit, inject, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InfiniteScrollCustomEvent, IonBreadcrumb, IonButton, IonButtons, IonCard, IonCardContent, IonCol, IonContent, IonGrid, IonHeader, IonIcon, IonInfiniteScroll, IonInfiniteScrollContent, IonItem, IonLabel, IonList, IonNote, IonRow, IonSearchbar, IonText, IonTitle, IonToolbar } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { addOutline, chevronForwardOutline, downloadOutline } from 'ionicons/icons';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EllipsisVerticalPopoverComponent } from '../../../components/ellipsis-vertical-popover/ellipsis-vertical-popover.component';
import { InvoiceService } from '../../../services/invoice.service';
import { ToastService } from '../../../services/toast.service';
import { AlertService } from '../../../services/alert.service';
import { AuthService } from '../../../services/auth.service';
import { InvoiceListItemSkeletonTextComponent } from '../../../components/skeleton-text/invoice-list-item-skeleton-text/invoice-list-item-skeleton-text.component';
import { Invoice } from '../../../interfaces/invoice';

@Component({
  selector: 'app-invoice-index',
  templateUrl: './invoice-index.page.html',
  styleUrls: ['./invoice-index.page.scss'],
  imports: [
    CommonModule, FormsModule, BreadcrumbsComponent, RouterLink, EllipsisVerticalPopoverComponent, 
    IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, IonCard, 
    IonCardContent, IonList, IonItem, IonTitle, IonButtons, IonButton, IonIcon, IonLabel, 
    IonNote, IonText, IonBreadcrumb, InvoiceListItemSkeletonTextComponent, 
    IonInfiniteScroll, IonInfiniteScrollContent, IonSearchbar, 
  ]
})
export class InvoiceIndexPage implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  private invoiceServ = inject(InvoiceService);
  private authServ = inject(AuthService);
  private toast = inject(ToastService);
  private alert = inject(AlertService);
  user = computed(() => this.authServ.user());
  contractUuid:any;
  rentalUuid:any;
  data = signal<any>(null);
  invoices = computed(() => this.data()?.invoices);
  contract = computed(() => this.data()?.contract);
  rental = computed(() => this.data()?.rental);
  activeOnly = signal<boolean>(true);
  filterOptions = signal<any>({
    activeOnly: true, 
  });
  filteredInvoices = computed(() => this.invoiceServ.filterInvoices(this.invoices(), this.filterOptions()));
  displayInvoices = signal<any>(null);
  isLoading = signal<boolean>(true);
  searchResults = signal<any>(null);
  loadedInvoices = signal<any>(null);
  batchSize:number = 48;
  loadComplete = signal<boolean>(false);
  constructor() { 
    addIcons({addOutline, downloadOutline, chevronForwardOutline});
    effect(() => {
      this.filterOptions.set({
        activeOnly: this.activeOnly(), 
      });
      if(this.searchResults()){
        this.displayInvoices.set(this.searchResults());
      }else{
        this.displayInvoices.set(this.loadedInvoices());
      }
    });
  }

  ngOnInit() {
  }

  async ionViewWillEnter(){
    this.isLoading.set(true);
    if(!this.user()){
      this.data.set(null);
      this.loadedInvoices.set(null);
      this.isLoading.set(false);
    }else{
      this.contractUuid = this.activatedRoute.snapshot.paramMap.get('contract_uuid');
      this.rentalUuid = this.activatedRoute.snapshot.paramMap.get('rental_uuid');
      let promise:any = this.invoiceServ.index();
      if(this.contractUuid){
        promise = this.invoiceServ.indexByContract(this.contractUuid);
      }else if(this.rentalUuid){
        promise = this.invoiceServ.indexByRental(this.rentalUuid);
      }
      const data = this.user() ? await promise : null;
      this.data.set(data);
      if(!this.loadedInvoices()){
        this.loadInvoices();
      }
      this.isLoading.set(false);
    }
  }

  searchInvoices(event:any){
    const query = event?.detail?.value;
    if(query && query !== ''){
      const results = this.invoices()?.filter((invoice:Invoice) => invoice.title?.toLowerCase().includes(query?.toLowerCase()));
      this.searchResults.set(results ?? null);
    }else{
      this.searchResults.set(null);
    }
  }

  async downloadInvoice(uuid:any){
    const success:any = await this.invoiceServ.download(uuid);
    if(success){
      this.toast.present("Invoice download started.");
    }else{
      this.toast.present("An error has occurred.");
    }
  }

  async delete(invoice:any){
    const ok:any = await this.alert.present(
      `Delete ${invoice?.id || 'Unlinked Invoice'}`, 
      "Are you sure you want to delete this invoice? This action can not be undone."
    );
    if(ok){
      const results:any = await this.invoiceServ.delete(invoice?.uuid);
      if(results?.success){
        this.toast.present(results?.message || "Invoice successfully deleted from the database.");
        const filtered:any = this.invoices()?.filter((m:any) => m?.uuid !== invoice?.uuid);
        this.data.set({...this.data, invoices: filtered});
      }
    }
  }

  onIonInfinite(event:InfiniteScrollCustomEvent) {
    this.loadInvoices();
    setTimeout(() => {
      event.target.complete();
    }, 220);
  }

  loadInvoices(){
    const loadedCount:number = this.loadedInvoices()?.length || 0;
    const totalCount:number = this.filteredInvoices()?.length || 0;
    if(loadedCount >= totalCount){
      this.loadComplete.set(true);
    }else{
      const update = this.filteredInvoices()?.slice(loadedCount, loadedCount+this.batchSize);
      this.loadedInvoices.set([...this.loadedInvoices() || [], ...update || []]);
    }
  }

}
