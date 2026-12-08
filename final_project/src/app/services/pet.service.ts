import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Pet } from '../models/pet';
import { environment } from '../../enviroments/enviroments';

@Injectable({ providedIn: 'root' })
export class PetService {
    private apiUrl = `${environment.apiBaseUrl}/api/v1/pets`;

    constructor(private http: HttpClient) {}

    getPets(): Observable<Pet[]> {
        return this.http.get<any>(this.apiUrl).pipe(map(r => r.data.pets));
    }
    getPetById(id: string): Observable<Pet> {
        return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(map(r => r.data.pet));
    }
    createPet(pet: Pet): Observable<Pet> {
        return this.http.post<any>(this.apiUrl, pet).pipe(map(r => r.data.pet));
    }
    updatePet(id: string, pet: Partial<Pet>): Observable<Pet> {
        return this.http.patch<any>(`${this.apiUrl}/${id}`, pet).pipe(map(r => r.data.pet));
    }
    deletePet(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}