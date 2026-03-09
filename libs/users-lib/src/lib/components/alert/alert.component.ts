import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

type alert = 'info'|'danger';

@Component({
  selector: 'lib-alert',
  imports: [CommonModule],
  templateUrl: './alert.component.html',
  styleUrl: './alert.component.css',
})
export class AlertComponent {
  public type = input<alert>('info');
  public title = input<string>();
}
