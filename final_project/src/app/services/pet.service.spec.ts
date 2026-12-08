import { TestBed } from '@angular/core/testing';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { PetService } from './pet.service';
import { environment } from '../../enviroments/enviroments';
import { Pet } from '../models/pet';

describe('PetService', () => {
  let service: PetService;
  let httpMock: HttpTestingController;
  const apiUrl = `${environment.apiBaseUrl}/api/v1/pets`;

  beforeEach(() => {
    TestBed.configureTestingModule({
        providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(PetService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());
  
  it('GET pets', () => {
    const mockPets = [{ _id: "1", name: "Vanilla", petType: "Cat" }];
    service.getPets().subscribe(result => expect(result).toEqual(mockPets));
    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('GET');
    req.flush({ data: { pets: mockPets } });
  });
});