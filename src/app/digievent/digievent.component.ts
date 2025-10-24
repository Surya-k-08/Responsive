import { Component } from '@angular/core';
import { FormComponent } from '../form/form.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-digievent',
  imports: [FormComponent,FormsModule],
  templateUrl: './digievent.component.html',
  styleUrl: './digievent.component.css'
})
export class DigieventComponent {
  title: string = ''; 

}
