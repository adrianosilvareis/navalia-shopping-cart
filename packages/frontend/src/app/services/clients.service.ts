import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Client } from '../interfaces/client';

@Injectable({
  providedIn: 'root'
})
export class ClientsService {

  private apiUrl = 'http://localhost:3000/clients';

  constructor(private http: HttpClient) { }

  getClients() {
    return this.http.get<Client[]>(this.apiUrl);
  }
}
