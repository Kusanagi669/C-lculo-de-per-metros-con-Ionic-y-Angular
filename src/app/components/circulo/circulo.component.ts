import { Component } from '@angular/core';
import { NgIf, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonImg, IonItem, IonInput, IonButton, IonText } from '@ionic/angular';
import { Circulo } from '../../models/figuras';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  imports: [NgIf, DecimalPipe, FormsModule, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonImg, IonItem, IonInput, IonButton, IonText],
})
export class CirculoComponent {
  radio: number | null = null;
  perimetro: number | null = null;
  error = '';

  // Valida el dato y calcula usando la clase Circulo
  calcular(): void {
    this.perimetro = null;
    this.error = '';
    const radio = Number(this.radio);
    if (!(radio > 0)) {
      this.error = 'Ingrese un radio mayor que cero.';
      return;
    }
    this.perimetro = new Circulo(radio).calcularPerimetro();
  }

  // Oculta el resultado anterior cuando cambia el dato
  limpiar(): void {
    this.perimetro = null;
    this.error = '';
  }
}
