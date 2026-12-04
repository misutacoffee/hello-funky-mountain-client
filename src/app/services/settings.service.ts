import { Service, signal,  } from '@angular/core';

@Service()
export class SettingsService {
  private readonly storageKey = 'settings';
  _settings = signal<any>(null);
  settings:any = this._settings.asReadonly();

  initialize(){
    this.getSettings();
  }

  toggleDarkPalette(shouldAdd: boolean) {
    document.documentElement.classList.toggle('ion-palette-dark', shouldAdd);
  }

  getSettings(): string | null {
    const value:any = localStorage.getItem(this.storageKey);
    const settings:any = JSON.parse(value);
    this._settings.set(settings);
    return settings
  }

  setSettings(settings: string): void {
    this._settings.set(settings);
    const value:string = JSON.stringify(settings);
    localStorage.setItem(this.storageKey, value);
  }

  clearSettings(): void {
    this._settings.set(null);
    localStorage.removeItem(this.storageKey);
  }

  hasSettings(): boolean {
    return this.getSettings() !== null;
  }
  
}
