import { Component, OnInit, signal, computed, inject, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, IonCard, 
  IonCardContent, IonList, IonItem, IonLabel, IonNote, IonButtons, IonButton, IonIcon, 
  IonText, IonBreadcrumb,
  IonInfiniteScroll,
  IonInfiniteScrollContent,
  IonSearchbar,
  InfiniteScrollCustomEvent, 
 } from '@ionic/angular';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ManufacturerModelService } from '../../../services/manufacturer-model.service';
import { EllipsisVerticalPopoverComponent } from '../../../components/ellipsis-vertical-popover/ellipsis-vertical-popover.component';
import { addIcons } from 'ionicons';
import { addOutline, chevronForwardOutline } from 'ionicons/icons';
import { ManufacturerService } from '../../../services/manufacturer.service';
import { AlertService } from '../../../services/alert.service';
import { ToastService } from '../../../services/toast.service';
import { ModelListItemSkeletonTextComponent } from '../../../components/skeleton-text/model-list-item-skeleton-text/model-list-item-skeleton-text.component';
import { Model } from '../../../interfaces/model';

@Component({
  selector: 'app-model-index',
  templateUrl: './model-index.page.html',
  styleUrls: ['./model-index.page.scss'],
  imports: [
    CommonModule, FormsModule, BreadcrumbsComponent, RouterLink, 
    IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, IonCard, 
    IonCardContent, IonList, IonItem, IonLabel, IonNote, IonButtons, IonButton, IonIcon, 
    IonText, IonBreadcrumb, EllipsisVerticalPopoverComponent, ModelListItemSkeletonTextComponent, 
    IonInfiniteScroll, IonInfiniteScrollContent, IonSearchbar, 
  ]
})
export class ModelIndexPage implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  private modelServ = inject(ManufacturerModelService);
  private manufacturerServ = inject(ManufacturerService);
  private alert = inject(AlertService);
  private toast = inject(ToastService);
  manufacturerUuid:any;
  data = signal<any>(null);
  models = computed(() => this.data()?.models || null);
  manufacturer = computed(() => this.data()?.manufacturer || null);
  activeOnly = signal<boolean>(true);
  filterOptions = signal<any>({
    activeOnly: this.activeOnly(), 
  });
  filteredModels = computed(() => this.filterModels(this.models(), this.filterOptions()));
  displayModels = signal<any>(null);
  isLoading = signal<boolean>(true);
  searchResults = signal<any>(null);
  loadedModels = signal<any>(null);
  batchSize:number = 48;
  loadComplete = signal<boolean>(false);
  constructor() { 
    addIcons({addOutline, chevronForwardOutline});
    effect(() => {
      this.filterOptions.set({
        activeOnly: this.activeOnly(), 
      });
      if(this.searchResults()){
        this.displayModels.set(this.searchResults());
      }else{
        this.displayModels.set(this.loadedModels());
      }
    });
  }

  ngOnInit() {
  }

  async ionViewWillEnter(){
    this.isLoading.set(true);
    this.manufacturerUuid = this.activatedRoute.snapshot.paramMap.get('manufacturer_uuid') as unknown as string;
    const data = this.manufacturerUuid ? await this.modelServ.indexByManufacturer(this.manufacturerUuid) :  await this.modelServ.index();
    this.data.set(data);
    if(!this.loadedModels()){
      this.loadModels();
    }
    this.isLoading.set(false);
  }

  searchModels(event:any){
    const query = event?.detail?.value;
    if(query && query !== ''){
      const results = this.models()?.filter((model:Model) => model.name?.toLowerCase().includes(query?.toLowerCase()));
      this.searchResults.set(results ?? null);
    }else{
      this.searchResults.set(null);
    }
  }

  filterModels(models:any, filterOptions:any){
    let filtered:any = models?.sort((a:Model, b:Model) => a.name.localeCompare(b.name));
    if(filterOptions?.activeOnly){
      filtered = filtered?.filter((model:any) => model?.is_active);
    }
    return filtered;
  }

  async delete(model:any){
    const ok:any = await this.alert.present(
      `Delete ${model?.name || 'Unknown Model'}`, 
      "Are you sure you want to delete this model? This action can not be undone."
    );
    if(ok){
      const results:any = await this.modelServ.delete(model?.uuid);
      if(results?.success){
        this.toast.present(results?.message || "Model successfully deleted from the database.");
        this.data.set({...this.data(), models: this.models()?.filter((m:any) => m.uuid !== model?.uuid)});
      }
    }
  }

  onIonInfinite(event:InfiniteScrollCustomEvent){
    this.loadModels();
    setTimeout(() => {
      event.target.complete();
    }, 220);
  }

  loadModels(){
    const loadedCount:number = this.loadedModels()?.length || 0;
    const totalCount:number = this.filteredModels()?.length || 0;
    if(loadedCount >= totalCount){
      this.loadComplete.set(true);
    }else{
      const update = this.filteredModels()?.slice(loadedCount, loadedCount+this.batchSize);
      this.loadedModels.set([...this.loadedModels() || [], ...update || []]);
    }
  }

}
