import { Component, OnInit, inject, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonCard, IonCardContent, IonTitle, IonToolbar, IonGrid, IonRow, IonIcon, IonCol, IonList, IonItem, IonLabel, IonBreadcrumb, IonButtons, IonButton, IonText, IonInfiniteScroll, IonInfiniteScrollContent, IonSearchbar, InfiniteScrollCustomEvent } from '@ionic/angular';
import { RouterLink } from '@angular/router';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';
import { EquipmentService } from '../../../services/equipment.service';
import { addIcons } from 'ionicons';
import { addOutline, chevronForwardOutline } from 'ionicons/icons';
import { EllipsisVerticalPopoverComponent } from '../../../components/ellipsis-vertical-popover/ellipsis-vertical-popover.component';
import { AlertService } from '../../../services/alert.service';
import { ToastService } from '../../../services/toast.service';
import { AuthService } from '../../../services/auth.service';
import { EquipmentListItemSkeletonTextComponent } from '../../../components/skeleton-text/equipment-list-item-skeleton-text/equipment-list-item-skeleton-text.component';
import { Equipment } from '../../../interfaces/equipment';

@Component({
  selector: 'app-equipment-index',
  templateUrl: './equipment-index.page.html',
  styleUrls: ['./equipment-index.page.scss'],
  imports: [
    IonContent, IonHeader, IonCard, IonCardContent, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, IonList, 
    IonItem, IonLabel, CommonModule, FormsModule, RouterLink, IonIcon, EllipsisVerticalPopoverComponent, 
    BreadcrumbsComponent, IonBreadcrumb, IonButtons, IonButton, IonText, EquipmentListItemSkeletonTextComponent, 
    IonInfiniteScroll, IonInfiniteScrollContent, IonSearchbar, 
  ]
})
export class EquipmentIndexPage implements OnInit {
  private equipmentServ = inject(EquipmentService);
  private authServ = inject(AuthService);
  private alert = inject(AlertService);
  private toast = inject(ToastService);
  user = computed(() => this.authServ.user());
  data = signal<any>(null);
  equipment = computed(() => this.data()?.equipment);
  activeOnly = signal<boolean>(true);
  filterOptions = signal<any>({
    activeOnly: this.activeOnly(), 
  });
  filteredEquipment = computed(() => this.equipmentServ.filterEquipment(this.equipment(), this.filterOptions()));
  displayEquipment = signal<any>(null);
  isLoading = signal<boolean>(true);
  searchResults = signal<any>(null);
  loadedEquipment = signal<any>(null);
  batchSize:number = 24;
  loadComplete = signal<boolean>(false);
  constructor() { 
    addIcons({addOutline, chevronForwardOutline});
    effect(() => {
      if(this.searchResults()){
        this.displayEquipment.set(this.searchResults());
      }else{
        this.displayEquipment.set(this.loadedEquipment());
      }
    })
  }

  ngOnInit() {
  }

  async ionViewWillEnter() {
    this.isLoading.set(true);
    const data:any = this.user() ? await this.equipmentServ.index() : null;
    this.data.set(data);
    if(!this.loadedEquipment()){
      this.loadEquipment();
    }
    this.isLoading.set(false);
  }

  searchEquipment(event:any){
    const query = event?.detail?.value;
    if(query && query !== ''){
      const results = this.equipment()?.filter((equipment:Equipment) => equipment?.name?.toLowerCase().includes(query.toLowerCase()));
      this.searchResults.set(results);
    }else{
      this.searchResults.set(null);
    }
  }

  async delete(equipment:any){
    const ok:any = await this.alert.present(
      `Delete ${equipment?.name || 'Unknown Equipment'}?`, 
      "Are you sure you want to delete this equipment? This action can not be undone.", 
    );
    if(ok){
      const results:any = await this.equipmentServ.delete(equipment?.uuid);
      if(results?.success){
        this.toast.present(results?.message || "Equipment successfully deleted from the database.");
        const filtered = this.equipment()?.filter((e:any) => e?.uuid !== equipment?.uuid);
        this.data.set({...this.data(), equipment: filtered});
      }else{
        this.toast.present(results?.error || "An error has occurred.");
      }
    }
  }

  onIonInfinite(event:InfiniteScrollCustomEvent){
    this.loadEquipment();
    setTimeout(() => {
      event.target.complete();
    }, 220);
  }

  loadEquipment(){
    const loadedCount:number = this.loadedEquipment()?.length || 0;
    const totalCount:number = this.filteredEquipment()?.length || 0;
    if(loadedCount >= totalCount){
      this.loadComplete.set(true);
    }else{
      const update = this.filteredEquipment()?.slice(loadedCount, totalCount);
      this.loadedEquipment.set([...this.loadedEquipment() || [], ...update || []]);
    }
  }

}
