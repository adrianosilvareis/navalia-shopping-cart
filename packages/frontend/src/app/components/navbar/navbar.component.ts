import { Component, Input, OnInit } from '@angular/core';
import { ClientsService } from '../../services/clients.service';
import { Observable } from 'rxjs';
import { Client } from '../../interfaces/client';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, FormsModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit {

  clients$!: Observable<Client[]>;
  selectedClientId!: string;
  clients!: Client[];

  constructor(
    private clientService: ClientsService,
    private cartService: CartService
  ) {}

  onClientSelect(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    const selectedClientId = selectElement.value;
    this.setClient(selectedClientId);
  }

  setClient(clientId: string) {
    this.selectedClientId = clientId;
    const selectedClient = this.clients.find(client => client.id === clientId);
    if (selectedClient) {
      console.log('Selected client:', selectedClient);
      this.cartService.selectClient(selectedClient);
    } else {
      console.error('Client not found:', clientId);
    }
  }

  ngOnInit() {
    this.clients$ = this.clientService.getClients();
    this.clients$.subscribe(clients => {
      if (clients.length > 0) {
        const selectedClientId = clients[0].id;
        this.clients = clients;
        this.setClient(selectedClientId);
      }
    });
  }
}
