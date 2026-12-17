import { Component, OnInit, inject, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InfiniteScrollCustomEvent, IonBreadcrumb, IonButton, IonButtons, IonCard, IonCardContent, IonCol, IonContent, IonGrid, IonHeader, IonIcon, IonInfiniteScroll, IonInfiniteScrollContent, IonItem, IonLabel, IonList, IonNote, IonRow, IonSearchbar, IonText, IonTitle, IonToolbar } from '@ionic/angular';
import { ContractService } from '../../../services/contract.service';
import { addIcons } from 'ionicons';
import { addOutline, chevronForwardOutline, squareOutline } from 'ionicons/icons';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';
import { RouterLink } from '@angular/router';
import { EllipsisVerticalPopoverComponent } from '../../../components/ellipsis-vertical-popover/ellipsis-vertical-popover.component';
import { ToastService } from '../../../services/toast.service';
import { AlertService } from '../../../services/alert.service';
import { AuthService } from '../../../services/auth.service';
import { ContractListItemSkeletonTextComponent } from '../../../components/skeleton-text/contract-list-item-skeleton-text/contract-list-item-skeleton-text.component';
import { Contract } from '../../../interfaces/contract';

@Component({
  selector: 'app-contract-index',
  templateUrl: './contract-index.page.html',
  styleUrls: ['./contract-index.page.scss'],
  imports: [
    CommonModule, FormsModule, BreadcrumbsComponent, RouterLink, EllipsisVerticalPopoverComponent, 
    IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, IonCard, 
    IonCardContent, IonList, IonItem, IonTitle, IonButtons, IonButton, IonIcon, IonLabel, 
    IonNote, IonText, IonBreadcrumb, ContractListItemSkeletonTextComponent, 
    IonInfiniteScroll, IonInfiniteScrollContent, IonSearchbar, 
  ]
})
export class ContractIndexPage implements OnInit {
  private contractServ = inject(ContractService);
  private authServ = inject(AuthService);
  private toast = inject(ToastService);
  private alert = inject(AlertService);
  user = computed(() => this.authServ.user());
  data = signal<any>(null);
  contracts = computed(() => this.data()?.contracts);
  activeOnly = signal<boolean>(true);
  filterOptions = signal<any>({
    activeOnly: this.activeOnly(), 
  });
  filteredContracts = computed(() => this.contractServ.filterContracts(this.contracts(), this.filterOptions()));
  displayContracts = signal<any>(null);
  isLoading = signal<boolean>(true);
  searchResults = signal<any>(null);
  loadedContracts = signal<any>(null);
  batchSize:number = 24;
  loadComplete = signal<boolean>(false);
  constructor() { 
    addIcons({addOutline, chevronForwardOutline, squareOutline});
    effect(() => {
      if(this.searchResults()){
        this.displayContracts.set(this.searchResults());
      }else{
        this.displayContracts.set(this.loadedContracts());
      }
    });
  }

  ngOnInit() {
  }

  async ionViewWillEnter(){
    this.isLoading.set(true);
    const data = this.user() ? await this.contractServ.index() : null;
    this.data.set(data);
    if(!this.loadedContracts()){
      this.loadContracts();
    }
    this.isLoading.set(false);
  }

  searchContracts(event:any){
    const query = event?.detail?.value;
    if(query && query !== ''){
      const results = this.contracts()?.filter((contract:Contract) => contract.name.toLowerCase().includes(query.toLowerCase()));
      this.searchResults.set(results);
    }else{
      this.searchResults.set(null);
    }
  }

  async delete(contract:any){
    const ok:any = await this.alert.present(`Delete ${contract?.name} as a contract?`, "Would you like to delete this contract? This action can not be undone.");
    if(ok){
      const results:any = await this.contractServ.delete(contract?.uuid);
      if(results?.success){
        this.toast.present(results?.message || "Contract successfully deleted.");
        const filtered:any = this.contracts()?.filter((c:any) => c?.uuid !== contract?.uuid);
        this.data.set({...this.data(), contracts: filtered});
      }else{
        this.toast.present("An error has occurred.");
      }
    }
  }

  onIonInfinite(event:InfiniteScrollCustomEvent){
    this.loadContracts();
    setTimeout(() => {
      event.target.complete();
    }, 220);
  }

  loadContracts(){
    const loadedCount:number = this.loadedContracts()?.length || 0;
    const totalCount:number = this.filteredContracts()?.length || 0;
    if(loadedCount >= totalCount){
      this.loadComplete.set(true);
    }else{
      const update = this.filteredContracts()?.slice(loadedCount, loadedCount+this.batchSize);
      this.loadedContracts.set([...this.loadedContracts() || [], ...update || []]);
    }
  }

}
