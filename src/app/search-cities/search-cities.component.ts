import {
  Component,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
  signal,
  model,
  inject,
} from '@angular/core';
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
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchCitiesComponent {
  cities = signal<Place[]>([]);
  optionValue = model<Place | null>(null);
  readonly placeholder = 'search for cities (Berlin, Kyiv...)';
  @Output() selectedCity = new EventEmitter<Place>();
  private travelPlannerService = inject(TravelPlannerService);

  search(event: AutoCompleteCompleteEvent) {
    this.travelPlannerService.getCities(event.query).subscribe(cities => {
      this.cities.set(cities);
    });
  }
  selectHandler(event: AutoCompleteSelectEvent) {
    this.selectedCity.emit(event.value);
    this.optionValue.set(null);
  }
}
