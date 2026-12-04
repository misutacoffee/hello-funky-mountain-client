import { Service, signal,  } from '@angular/core';

@Service()
export class SettingsService {
  private readonly storageKey = 'settings';
  private mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  _settings = signal<any>(null);
  settings:any = this._settings.asReadonly();
  colorScheme = signal<any>('system');

  initialize(){
    const settings:any = this.getSettings();
    const scheme:any = settings?.colorScheme || 'system';
    this.setColorScheme(scheme);
    // this.mediaQuery.addEventListener('change', (event:any) => {
    //   if(this.colorScheme() == 'system'){
    //     // set color scheme 
    //   }
    // });
  }

  setColorScheme(scheme:string){
    switch(scheme){
      case 'light': 
        this.toggleDarkPalette(false);
        break;
      case 'dark': 
        this.toggleDarkPalette(true);
        break;
      case 'system': 
        // 
        const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
        this.toggleDarkPalette(isDarkMode);
        break;
      default: 
        // 
    }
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
