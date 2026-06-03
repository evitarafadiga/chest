import { Component } from '@angular/core';

@Component({
  selector: 'app-open-chest',
  template: `<div class="open-chest"><p>Baú Aberto!</p></div>`,
  styles: [`
    .open-chest {
      color: #fff;
      font-family: 'Uncial Antiqua', serif;
      font-size: 2rem;
      text-align: center;
      padding: 2rem;
      background: rgba(0, 0, 0, 0.7);
      border-radius: 20px;
      border: 2px solid #ffd700;
      text-shadow: 0 0 10px #ffd700;
    }
  `],
})
export class OpenChest {}