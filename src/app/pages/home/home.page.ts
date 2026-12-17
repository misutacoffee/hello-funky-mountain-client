import { Component, inject, OnInit, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton, IonButtons, IonCard, IonCardSubtitle, IonCardContent, IonCardHeader,
  IonCardTitle, IonCol, IonContent, IonGrid, IonHeader, IonIcon, IonInput, IonItem,
  IonList, IonLabel, IonNote, IonRow, IonSelect, IonSelectOption, IonTextarea,
  IonTitle, IonToolbar, IonText,
  IonSearchbar,
  IonInfiniteScroll,
  IonInfiniteScrollContent,
  InfiniteScrollCustomEvent,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { addOutline, mailOutline, notificationsOutline } from 'ionicons/icons';
import { Router, RouterLink } from '@angular/router';
import { HomeService } from '../../services/home.service';
import { AuthService } from '../../services/auth.service';
import { environment } from '../../../environments/environment';
import { GuestService } from '../../services/guest.service';
import { ToastService } from '../../services/toast.service';
import { EllipsisVerticalPopoverComponent } from '../../components/ellipsis-vertical-popover/ellipsis-vertical-popover.component';
import { RentalService } from '../../services/rental.service';
import { AlertService } from '../../services/alert.service';
import { RentalCardSkeletonTextComponent } from '../../components/skeleton-text/rental-card-skeleton-text/rental-card-skeleton-text.component';
import { Rental } from '../../interfaces/rental';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, IonList, IonItem, 
    IonLabel, FormsModule, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle,
    IonCardSubtitle, IonCardContent, IonButton, IonButtons, IonIcon, IonInput, IonLabel, IonItem, 
    IonSelect, IonSelectOption, IonTextarea, RouterLink, IonNote, IonText, EllipsisVerticalPopoverComponent, 
    IonSearchbar, IonInfiniteScroll, IonInfiniteScrollContent, RentalCardSkeletonTextComponent, 
  ]
})
export class HomePage implements OnInit {
  private homeServ = inject(HomeService);
  private authServ = inject(AuthService);
  private guestServ = inject(GuestService);
  private rentalServ = inject(RentalService);
  private alert = inject(AlertService);
  private toast = inject(ToastService);
  private router = inject(Router);
  appName = environment.appName;
  data = signal<any>(null);
  contracts = computed(() => this.data()?.contracts || []);
  equipment = computed(() => this.data()?.equipment || []);
  invoices = computed(() => this.data()?.invoices || []);
  manufacturers = computed(() => this.data()?.manufacturers || []);
  models = computed(() => this.data()?.manufacturerModels || []);
  users = computed(() => this.data()?.users || []);
  user = computed(() => this.authServ.user());
  messages = computed(() => this.data()?.messages || []);
  notifications = computed(() => this.data()?.notifications || []);
  rentals = computed(() => this.data()?.rentals || []);
  filterOptions = signal<any>({
    incompleteOnly: true, 
  });
  displayRentals = signal<any>(null);
  isLoading = signal<any>(true);
  filteredRentals = computed(() => this.rentalServ.filterRentals(this.rentals(), this.filterOptions()));
  searchResults = signal<any>(null);
  loadedRentals = signal<any>(null);
  batchSize:number = 12;
  loadComplete = signal<boolean>(false);
  constructor() { 
    addIcons({addOutline, notificationsOutline, mailOutline});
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

  async ionViewWillEnter() {
    this.isLoading.set(true);
    const data = this.user() ? await this.homeServ.getHomeData() : await this.guestServ.getHomeData();
    this.data.set(data);
    if(!this.loadedRentals()){
      this.loadRentals();
    }
    this.isLoading.set(false);
  }

  searchRentals(event:any){
    const query = event?.detail?.value;
    if(query && query !== ''){
      const results = this.rentals()?.filter((rental:Rental) => rental.name?.toLowerCase().includes(query?.toLowerCase()));
      this.searchResults.set(results);
    }else{
      this.searchResults.set(null);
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
        this.data.set({...this.data, rentals: filtered});
      }
    }
  }

  async enterDemoMode(){
    const results:any = await this.guestServ.enterDemoMode();
    if(results?.success){
      this.toast.present(results?.message || "Successfully entered demo mode.");
      const data = this.user() ? await this.homeServ.getHomeData() : await this.guestServ.getHomeData();
      this.data.set(data);
      if(!this.loadedRentals()){
        this.loadRentals();
      }
    }else{
      this.toast.present(results?.message || "An error has occurred.");
    }
  }

  onIonInfinite(event: InfiniteScrollCustomEvent) {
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
