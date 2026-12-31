// Clase base abstracta: no se puede instanciar
export abstract class FiguraGeometrica {
  constructor(private nombre: string) {}

  // Cada figura concreta define su propia fórmula
  public abstract calcularPerimetro(): number;
}

export class Circulo extends FiguraGeometrica {
  constructor(private radio: number) {
    super('Círculo');
  }

  public calcularPerimetro(): number {
    return 2 * Math.PI * this.radio;
  }
}

export class TrianguloEscaleno extends FiguraGeometrica {
  constructor(private ladoA: number, private ladoB: number, private ladoC: number) {
    super('Triángulo');
  }

  public calcularPerimetro(): number {
    return this.ladoA + this.ladoB + this.ladoC;
  }
}

// Hereda calcularPerimetro: solo fija los tres lados iguales
export class TrianguloEquilatero extends TrianguloEscaleno {
  constructor(ladoA: number) {
    super(ladoA, ladoA, ladoA);
  }
}
