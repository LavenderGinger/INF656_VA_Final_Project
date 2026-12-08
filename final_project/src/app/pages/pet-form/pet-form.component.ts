import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, Validators, FormBuilder } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';
import { PetService } from '../../services/pet.service';

@Component({
  selector: 'app-pet-form',
  standalone: true,
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSnackBarModule, MatButtonModule, RouterLink],
  templateUrl: './pet-form.component.html',
})
export class PetFormComponent implements OnInit {
  id: string | null = null;
  serverErrors: string[] = [];
  saving = false;

  form = this.fb.nonNullable.group({
    name: ["", Validators.required],
    petType: ["", Validators.required],
    breed: [""],
    gender: [""],
    age: [""],
    notes: [""]
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar,
    private petService: PetService
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get("id");
    if (this.id) {
      this.petService.getPetById(this.id).subscribe({
        next: pet => this.form.patchValue(pet),
        error: () => this.router.navigate(["/"])
      });
    }
  }

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.saving = true;
    this.serverErrors = [];
    const petValue = this.form.getRawValue();
    const request = this.id ? this.petService.updatePet(this.id, petValue) : this.petService.createPet(petValue);

    request.subscribe({
      next: () => {
        this.snackBar.open("Pet was saved successfully.", "Okay", { duration: 3000 });
        this.router.navigate(["/"]);
      },
      error: err => {
        this.saving = false;
        this.serverErrors = err.error?.errors ?? [err.status === 0 ? "Can't reach the server." : "Couldn't save pet."];
      }
    });
  }
}
