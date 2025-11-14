import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { TravelPlannerService } from '../services/travel-planner.service';
import { TravelPlansCardComponent } from '../travel-plans-card/travel-plans-card.component';

@Component({
  selector: 'app-travel-plans-list',
  standalone: true,
  imports: [TravelPlansCardComponent, AsyncPipe],
  templateUrl: './travel-plans-list.component.html',
  styleUrl: './travel-plans-list.component.scss',
})
export class TravelPlansListComponent {
  private travelPlannerService = inject(TravelPlannerService);

  selectedCitiesList = this.travelPlannerService.getSelectedCitiesList();
}
