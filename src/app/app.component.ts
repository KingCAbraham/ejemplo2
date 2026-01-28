import { Component } from '@angular/core';
import { ProductoComponent } from './components/producto/producto.component';
import { titleConfig, descriptionConfig, urlConfig } from './models/config';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductoComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Este es mi segundo proyecto en Angular: Carlos Chavez';

  titleConfig = titleConfig;
  descriptionConfig = descriptionConfig;
  urlConfig = urlConfig;
}
