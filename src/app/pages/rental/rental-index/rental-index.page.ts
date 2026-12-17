import { Component, OnInit, inject, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InfiniteScrollCustomEvent, IonBreadcrumb, IonButton, IonButtons, IonCard, IonCardContent, IonCol, IonContent, IonGrid, IonHeader, IonIcon, IonInfiniteScroll, IonInfiniteScrollContent, IonItem, IonLabel, IonList, IonNote, IonRow, IonSearchbar, IonText, IonTitle, IonToolbar } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { addOutline, chevronForwardOutline } from 'ionicons/icons';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EllipsisVerticalPopoverComponent } from '../../../components/ellipsis-vertical-popover/ellipsis-vertical-popover.component';
import { RentalService } from '../../../services/rental.service';
import { AlertService } from '../../../services/alert.service';
import { ToastService } from '../../../services/toast.service';
import { AuthService } from '../../../services/auth.service';
import { RentalListItemSkeletonTextComponent } from '../../../components/skeleton-text/rental-list-item-skeleton-text/rental-list-item-skeleton-text.component';
import { Rental } from '../../../interfaces/rental';

@Component({
  selector: 'app-rental-index',
  templateUrl: './rental-index.page.html',
  styleUrls: ['./rental-index.page.scss'],
  imports: [
    CommonModule, FormsModule, BreadcrumbsComponent, RouterLink, EllipsisVerticalPopoverComponent, 
    IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, IonCard, IonInfiniteScrollContent, 
    IonCardContent, IonList, IonItem, IonTitle, IonButtons, IonButton, IonIcon, IonLabel, IonSearchbar, 
    IonNote, IonText, IonBreadcrumb, RentalListItemSkeletonTextComponent, IonInfiniteScroll, 
  ]
})
export class RentalIndexPage implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  private rentalServ = inject(RentalService);
  private authServ = inject(AuthService);
  private alert = inject(AlertService);
  private  toast = inject(ToastService);
  user = computed(() => this.authServ.user());
  contractUuid:any;
  data = signal<any>(null);
  contract = computed(() => this.data()?.contract);
  rentals = computed(() => this.data()?.rentals);
  activeOnly = signal<boolean>(true);
  filterOptions = signal<any>({
    activeOnly: this.activeOnly(), 
  });
  filteredRentals = computed(() => this.rentalServ.filterRentals(this.rentals(), this.filterOptions()));
  displayRentals = signal<any>(null);
  isLoading = signal<boolean>(true);
  pageInit = signal<boolean>(false);
  searchResults = signal<any>(null);
  loadedRentals = signal<any>(null);
  batchSize:number = 12;
  loadComplete = signal<boolean>(false);
  constructor() { 
    addIcons({addOutline, chevronForwardOutline});
    effect(() => {
      if(this.searchResults()){
        this.displayRentals.set(this.searchResults());
      }else{
        this.displayRentals.set(this.loadedRentals());
      }
    });
  }

  ngOnInit() {
  }

  async ionViewWillEnter(){
    this.isLoading.set(true);
    if(!this.user()){
      this.data.set(null);
      this.loadedRentals.set(null);
      this.isLoading.set(false);
      this.pageInit.set(true);
    }else{
      this.contractUuid = this.activatedRoute.snapshot.paramMap.get('contract_uuid');
      const data = this.contractUuid ? await this.rentalServ.indexByContract(this.contractUuid) : await this.rentalServ.index();
      this.data.set(data);
      if(!this.loadedRentals()){
        this.loadRentals();
      }
      this.isLoading.set(false);
      this.pageInit.set(true);
    }
  }

  searchRentals(event:any){
    const query = event?.detail?.value;
    if(query && query !== ''){
      const results = this.rentals()?.filter((rental:Rental) => rental.name?.toLowerCase().includes(query?.toLowerCase()));
      this.searchResults.set(results ?? null);
    }else{
      this.searchResults.set(null);
    }
  }

  async delete(rental:any){
    const ok:any = await this.alert.present(
      `Delete ${rental?.id || 'Unlinked Rental'}`, 
      "Are you sure you want to delete this rental? This action can not be undone."
    );
    if(ok){
      const results:any = await this.rentalServ.delete(rental?.uuid);
      if(results?.success){
        this.toast.present(results?.message || "Rental successfully deleted from the database.");
        const filtered:any = this.rentals()?.filter((m:any) => m?.uuid !== rental?.uuid);
        this.data.set({...this.data, rentals: filtered});
      }
    }
  }

  onIonInfinite(event:InfiniteScrollCustomEvent){
    this.loadRentals();
    setTimeout(() => {
      event.target.complete();
    }, 220);
  }

  loadRentals(){
    const loadedCount:number = this.loadedRentals()?.length || 0;
    const totalCount:number = this.filteredRentals()?.length || 0;
    if(loadedCount >= totalCount){
      this.loadComplete.set(true);
    }else{
      const update = this.filteredRentals()?.slice(loadedCount, loadedCount+this.batchSize);
      this.loadedRentals.set([...this.loadedRentals() || [], ...update || []]);
    }
  }

}
