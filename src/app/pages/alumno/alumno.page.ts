import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonText
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-alumno',
  templateUrl: './alumno.page.html',
  styleUrls: ['./alumno.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonText
  ]
})
export class AlumnoPage {

  nombre: string = '';
  primerParcial!: number;
  segundoParcial!: number;
  promedio: number | null = null;
  mensajeError: string = '';

  calcularPromedio() {

    // Validar campos vacíos
    if (!this.nombre || this.primerParcial == null || this.segundoParcial == null) {
      this.mensajeError = 'Todos los campos son obligatorios';
      this.promedio = null;
      return;
    }

    // Validar que sean numéricos
    if (isNaN(this.primerParcial) || isNaN(this.segundoParcial)) {
      this.mensajeError = 'Las calificaciones deben ser numéricas';
      this.promedio = null;
      return;
    }

    // Validar rango
    if (
      this.primerParcial < 0 || this.primerParcial > 10 ||
      this.segundoParcial < 0 || this.segundoParcial > 10
    ) {
      this.mensajeError = 'Las notas deben estar entre 0 y 10';
      this.promedio = null;
      return;
    }

    // Calcular promedio
    this.promedio = (this.primerParcial + this.segundoParcial) / 2;
    this.mensajeError = '';
  }
}
