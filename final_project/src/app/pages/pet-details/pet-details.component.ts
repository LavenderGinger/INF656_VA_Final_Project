import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { PetService } from '../../services/pet.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Pet } from '../../models/pet';

@Component({
  selector: 'app-pet-details',
  standalone: true,
  imports: [RouterLink, MatButtonModule, MatCardModule, MatSnackBarModule, MatProgressSpinnerModule],
  templateUrl: './pet-details.component.html',
  styleUrl: './pet-details.component.css',
})
export class PetDetailsComponent implements OnInit {
  pet: Pet | null = null;
  loading = true;
  error = "";

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar,
    private petService: PetService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id")!;
    this.petService.getPetById(id).subscribe({
      next: pet => { this.pet = pet; this.loading = false; },
      error: err => { this.error = err.status === 404 || err.status === 400 ? "Pet not found" : "Could not load pet"; this.loading = false; }
    });
  }

  remove() {
    if (!this.pet?._id || !confirm(`Are you sure you want to remove ${this.pet.name}?`)) return;
    this.petService.deletePet(this.pet._id).subscribe({
      next: () => {
        this.snackBar.open(`${this.pet?.name} has been removed.`, "Okay", { duration: 3000 });
        this.router.navigate(["/"]);
      },
      error: () => this.snackBar.open(`Could not remove ${this.pet?.name}.`, "Okay", { duration: 3000 })
    });
  }
}
