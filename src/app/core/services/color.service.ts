import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Category } from '../interfaces/category.inteface';
import { Observable } from 'rxjs';
import { ColorKey } from '../interfaces/color-key.interface';
import { ColorConfig } from '../interfaces/color-config.interface';

@Injectable({
  providedIn: 'root',
})
export class ColorService {

  readonly colorMap: Record<ColorKey, ColorConfig> = {
    neon: { hex: '#00E5FF', bg: '#00E5FF15', border: '#00E5FF44', text: '#00E5FF' },
    plasma: { hex: '#7B2FFF', bg: '#7B2FFF15', border: '#7B2FFF44', text: '#9B5FFF' },
    ember: { hex: '#FF4B1F', bg: '#FF4B1F15', border: '#FF4B1F44', text: '#FF6B4F' },
    pulse: { hex: '#39FF5C', bg: '#39FF5C15', border: '#39FF5C44', text: '#39FF5C' },
    gold: { hex: '#FFD700', bg: '#FFD70015', border: '#FFD70044', text: '#FFD700' },
  };

  readonly colorNamesOptions: { label: string, colorKey: ColorKey }[] = [
    { label: 'Cyan', colorKey: 'neon' },
    { label: 'Púrpura', colorKey: 'plasma' },
    { label: 'Naranja', colorKey: 'ember' },
    { label: 'Verde', colorKey: 'pulse' },
    { label: 'Dorado', colorKey: 'gold' },
  ]

  getColor(colorKey: ColorKey) {
    return this.colorMap[colorKey];
  }

}
