import { Component, inject } from '@angular/core';
import { Place } from './iterfaces/place.interface';
import { TravelPlannerService } from './services/travel-planner.service';
import { SearchCitiesComponent } from './search-cities/search-cities.component';
import { TravelPlansListComponent } from './travel-plans-list/travel-plans-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SearchCitiesComponent, TravelPlansListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private travelPlannerService = inject(TravelPlannerService);
  selectCityHandler(city: Place) {
    this.travelPlannerService.addCityToList(city);
  }
}
