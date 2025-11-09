import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TravelPlannerService } from '../services/travel-planner.service';
import {
  AutoCompleteCompleteEvent,
  AutoCompleteModule,
  AutoCompleteSelectEvent,
} from 'primeng/autocomplete';
import { Place } from '../iterfaces/place.interface';

@Component({
  selector: 'app-search-cities',
  standalone: true,
  imports: [CommonModule, FormsModule, AutoCompleteModule],
  templateUrl: './search-cities.component.html',
  styleUrl: './search-cities.component.scss',
})
export class SearchCitiesComponent {
  cities: Place[] = [];
  optionValue: Place | null = null;
  @Output() selectedCity = new EventEmitter<Place>();
  placeholder = 'search for cities (Berlin, Kyiv...)';
  constructor(private travelPlannerService: TravelPlannerService) {}

  search(event: AutoCompleteCompleteEvent) {
    this.travelPlannerService.getCities(event.query).subscribe(cities => {
      this.cities = [...cities];
    });
  }
  selectHandler(event: AutoCompleteSelectEvent) {
    this.selectedCity.emit(event.value);
    this.optionValue = null;
  }
}
