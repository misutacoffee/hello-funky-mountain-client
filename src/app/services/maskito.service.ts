import { Service } from '@angular/core';
import { MaskitoOptions } from '@maskito/core';
import { maskitoNumber } from '@maskito/kit';

@Service()
export class MaskitoService {

  currencyToNumber(value: string | number | null | undefined): number {
    if (typeof value === 'number') return value;
    if (!value) return 0;
    const cleaned = value.replace(/[^0-9.-]+/g, '').replace(/,/g, '');
    const parsed = Number(cleaned);
    return Number.isNaN(parsed) ? 0 : parsed;
  }
  
  numberOptions = maskitoNumber({
    minimumFractionDigits: 2, 
    maximumFractionDigits: 2, 
    decimalSeparator: '.', 
    min: 0, 
    prefix: '$', 
    thousandSeparator: ',',
  });

  readonly currencyMaskOptions: MaskitoOptions = {
    ...this.numberOptions, 
    plugins: [
      ...this.numberOptions.plugins, 
    ], 
  }

}
