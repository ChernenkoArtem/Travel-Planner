import { DatePipe } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { Component, inject, Input } from '@angular/core';
import { CityPlace, TravelPlansCity } from '../iterfaces/place.interface';
import { TravelPlannerService } from '../services/travel-planner.service';
import { PlaceFormComponent } from './place-form/place-form.component';

@Component({
  selector: 'app-travel-plans-card',
  standalone: true,
  imports: [ButtonModule, PlaceFormComponent, DatePipe],
  templateUrl: './travel-plans-card.component.html',
  styleUrl: './travel-plans-card.component.scss',
})
export class TravelPlansCardComponent {
  private travelPlannerService = inject(TravelPlannerService);
  isOpenForm = false;
  editPlace: CityPlace | null = null;
  @Input() city!: TravelPlansCity;

  removeCity() {
    this.travelPlannerService.removeCityFromList(this.city);
  }

  closeAddForm(isOpenForm: boolean): void {
    this.isOpenForm = isOpenForm;
    this.editPlace = null;
  }

  openAddForm() {
    this.isOpenForm = true;
  }

  openEditForm(editPlace: CityPlace) {
    this.isOpenForm = true;
    this.editPlace = editPlace;
  }

  removePlace(deletePlace: CityPlace) {
    this.travelPlannerService.removePlaceFromCityList(this.city, deletePlace);
  }
}
