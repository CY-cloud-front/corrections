import { Component } from '@angular/core';
import { environment } from '../environments/environment';

console.log(environment.apiUrl);

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
