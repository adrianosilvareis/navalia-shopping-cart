import { Express } from 'express';
import { allClientListRouter } from './main/all-clients-list.router';

export function setupClientRoutes(app: Express) {
  allClientListRouter(app);
  console.log('Client module routes have been set up.');
}