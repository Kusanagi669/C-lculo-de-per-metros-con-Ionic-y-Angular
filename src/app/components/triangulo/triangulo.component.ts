import { Component } from '@angular/core';
import { NgIf, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonImg, IonItem, IonInput, IonButton, IonText } from '@ionic/angular';
import { TrianguloEscaleno } from '../../models/figuras';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  imports: [NgIf, DecimalPipe, FormsModule, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonImg, IonItem, IonInput, IonButton, IonText],
})
export class TrianguloComponent {
  ladoA: number | null = null;
  ladoB: number | null = null;
  ladoC: number | null = null;
  perimetro: number | null = null;
  error = '';

  // Valida los lados y calcula usando la clase TrianguloEscaleno
  calcular(): void {
    this.limpiar();
    const a = Number(this.ladoA);
    const b = Number(this.ladoB);
    const c = Number(this.ladoC);
    if (!(a > 0 && b > 0 && c > 0)) {
      this.error = 'Ingrese tres lados mayores que cero.';
    } else if (a === b || b === c || a === c) {
      this.error = 'En un triángulo escaleno los tres lados son distintos.';
    } else if (a + b <= c || a + c <= b || b + c <= a) {
      this.error = 'Esos lados no forman un triángulo.';
    } else {
      this.perimetro = new TrianguloEscaleno(a, b, c).calcularPerimetro();
    }
  }

  // Oculta el resultado anterior cuando cambia un dato
  limpiar(): void {
    this.perimetro = null;
    this.error = '';
  }
}
