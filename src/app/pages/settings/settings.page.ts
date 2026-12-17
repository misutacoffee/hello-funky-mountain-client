import { Component, OnInit, inject, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, IonCard, 
  IonCardContent, IonList, IonRadio, IonRadioGroup, IonItem, IonLabel, IonNote, 
  IonInput, IonButtons, IonButton, IonBreadcrumb,
  IonCardTitle,
  IonCardSubtitle,
  IonCardHeader,
  IonText
 } from '@ionic/angular';
import { RouterLink } from '@angular/router';
import { BreadcrumbsComponent } from '../../components/breadcrumbs/breadcrumbs.component';
import { SettingsService } from '../../services/settings.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  imports: [
    CommonModule, FormsModule, RouterLink, BreadcrumbsComponent, 
    IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, IonCard, 
    IonCardContent, IonList, IonRadio, IonRadioGroup, IonItem, IonLabel, IonNote, 
    IonInput, IonButtons, IonButton, IonBreadcrumb, IonCardTitle, IonCardSubtitle, 
    IonCardHeader, IonText, 
  ]
})
export class SettingsPage implements OnInit {
  private settingsServ = inject(SettingsService);
  settings = signal<any>(null);
  colorScheme = computed(() => this.settings()?.colorScheme || 'system');
  constructor() { }

  ngOnInit() {
  }

  async ionViewWillEnter(){
    const settings = this.settingsServ.getSettings();
    this.settings.set(settings);
  }

  onColorSchemeChange(event: any) {
    const scheme = event?.detail?.value;
    this.settingsServ.setColorScheme(scheme);
    this.settings.set({...this.settings(), colorScheme: scheme});
    this.settingsServ.setSettings(this.settings());
  }

}
