import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AvatarComponent } from './componets/avatar/avatar'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, AvatarComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pgm_class_3');
}
