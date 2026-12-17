import { Component, OnInit, inject, computed, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonTitle, IonBreadcrumb, IonToolbar, IonGrid, 
  IonRow, IonCol, IonItem, IonCard, IonCardContent, IonList, IonLabel, 
  IonButtons, IonButton, IonIcon, IonCardTitle, IonNote, IonText,
  IonInfiniteScroll,
  IonInfiniteScrollContent,
  IonSearchbar,
  InfiniteScrollCustomEvent, 
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { addOutline, chevronForwardOutline, ellipsisVerticalOutline } from 'ionicons/icons';
import { ManufacturerService } from '../../../services/manufacturer.service';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';
import { RouterLink } from '@angular/router';
import { EllipsisVerticalPopoverComponent } from '../../../components/ellipsis-vertical-popover/ellipsis-vertical-popover.component';
import { AlertService } from '../../../services/alert.service';
import { ToastService } from '../../../services/toast.service';
import { ManufacturerListItemSkeletonTextComponent } from '../../../components/skeleton-text/manufacturer-list-item-skeleton-text/manufacturer-list-item-skeleton-text.component';
import { Manufacturer } from '../../../interfaces/manufacturer';

@Component({
  selector: 'app-manufacturer-index',
  templateUrl: './manufacturer-index.page.html',
  styleUrls: ['./manufacturer-index.page.scss'],
  imports: [
    IonContent, IonHeader, RouterLink, IonTitle, IonBreadcrumb, BreadcrumbsComponent, 
    IonToolbar, IonGrid, IonRow, IonCol, IonItem, IonCard, IonCardContent, 
    IonList, IonLabel, IonButtons, IonButton, IonIcon, IonCardTitle, IonNote, IonText, 
    CommonModule, FormsModule, EllipsisVerticalPopoverComponent, ManufacturerListItemSkeletonTextComponent, 
    IonInfiniteScroll, IonInfiniteScrollContent, IonSearchbar, 
  ]
})
export class ManufacturerIndexPage implements OnInit {
  private manufacturerServ = inject(ManufacturerService);
  private alert = inject(AlertService);
  private toast = inject(ToastService);
  data = signal<any>(null);
  manufacturers = computed(() => this.data()?.manufacturers);
  filteredManufacturers = computed(() => this.manufacturerServ.filterManufacturers(this.manufacturers(), this.filterOptions()));
  displayManufacturers = signal<any>(null);
  filterOptions = signal<any>({
    activeOnly: true, 
  });
  activeOnly = signal<boolean>(true);
  isLoading = signal<boolean>(true);
  searchResults = signal<any>(null);
  loadedManufacturers = signal<any>(null);
  batchSize:number = 48;
  loadComplete = signal<boolean>(false);
  constructor() { 
    addIcons({addOutline, ellipsisVerticalOutline, chevronForwardOutline});
    effect(() => {
      this.filterOptions.set({
        activeOnly: this.activeOnly(), 
      });
      if(this.searchResults()){
        this.displayManufacturers.set(this.searchResults());
      }else{
        this.displayManufacturers.set(this.loadedManufacturers());
      }
    });
  }

  ngOnInit() {
  }

  async ionViewWillEnter(){
    this.isLoading.set(true);
    const data = await this.manufacturerServ.index();
    this.data.set(data);
    if(!this.loadedManufacturers()){
      this.loadManufacturers();
    }
    this.isLoading.set(false);
  }

  searchManufacturers(event:any){
    const query = event?.detail?.value;
    if(query && query !== ''){
      const results = this.manufacturers()?.filter((manufacturer:Manufacturer) => manufacturer.name.toLowerCase().includes(query.toLowerCase()));
      this.searchResults.set(results);
    }else{
      this.searchResults.set(null);
    }
  }

  async delete(manufacturer:any){
    const ok:any = await this.alert.present(
      `Delete ${manufacturer?.name || 'Unknown Manufacturer'}`, 
      "Are you sure you want to delete this manufacturer? This action can not be undone."
    );
    if(ok){
      const results:any = await this.manufacturerServ.delete(manufacturer?.uuid);
      if(results?.success){
        this.toast.present(results?.message || "Manufacturer successfully deleted from the database.");
        this.data.set({...this.data, manufacturers: this.manufacturers()?.filter((m:any) => m?.uuid !== manufacturer?.uuid)});
      }
    }
  }

  onIonInfinite(event:InfiniteScrollCustomEvent){
    this.loadManufacturers();
    setTimeout(() => {
      event.target.complete();
    }, 220);
  }

  loadManufacturers(){
    const loadedCount:number = this.loadedManufacturers()?.length || 0;
    const totalCount:number = this.filteredManufacturers()?.length || 0;
    if(loadedCount >= totalCount){
      this.loadComplete.set(true);
    }else{
      const update = this.filteredManufacturers()?.slice(loadedCount, loadedCount+this.batchSize);
      this.loadedManufacturers.set([...this.loadedManufacturers() || [], ...update || []]);
    }
  }

}
