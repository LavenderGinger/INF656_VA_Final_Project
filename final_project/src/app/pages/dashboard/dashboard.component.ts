import { Component, OnInit } from '@angular/core';
import { Pet } from '../../models/pet';
import { PetService } from '../../services/pet.service';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { PetCardComponent } from '../../components/pet-card/pet-card.component';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule, MatButtonModule, MatFormFieldModule, MatInputModule, PetCardComponent, MatSnackBarModule, MatProgressSpinnerModule, RouterLink],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
  pets: Pet[] = [];
  search = "";
  loading = true;
  error = "";

  constructor(private petService: PetService, private snackBar: MatSnackBar) {}
  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.error = "";
    this.petService.getPets().subscribe({
      next: pets => { this.pets = pets; this.loading = false; },
      error: err => { this.error = err.status === 0 ? "Unable to connect to server" : "Could not load pets"; this.loading = false; }
    });
  }

  get filtered(): Pet[] {
    const search = this.search.trim().toLowerCase();
    return search ? this.pets.filter(p => `${p.name} ${p.petType} ${p.breed ?? ""}`.toLowerCase().includes(search)) : this.pets;
  }

  remove(pet: Pet) {
    if (!pet._id || !confirm(`Are you sure you want to remove ${pet.name}?`)) return;
    this.petService.deletePet(pet._id).subscribe({
      next: () => {
        this.pets = this.pets.filter(p => p._id !== pet._id);
        this.snackBar.open(`${pet.name} has been removed.`, "Okay", { duration: 3000 });
      },
      error: () => this.snackBar.open(`Could not remove ${pet.name}.`, "Okay", { duration: 3000 })
    });
  }
}
