import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Pet } from '../../models/pet';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-pet-card',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, RouterLink],
  templateUrl: './pet-card.component.html',
  styleUrl: "./pet-card.component.css"
})
export class PetCardComponent {
  @Input({ required: true }) pet!: Pet;
  @Output() remove = new EventEmitter<Pet>();
}
