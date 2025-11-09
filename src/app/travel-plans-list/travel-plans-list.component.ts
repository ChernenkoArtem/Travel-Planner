import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Place } from '../iterfaces/place.interface';
import { TravelPlannerService } from '../services/travel-planner.service';
import { TravelPlansCardComponent } from '../travel-plans-card/travel-plans-card.component';

@Component({
  selector: 'app-travel-plans-list',
  standalone: true,
  imports: [TravelPlansCardComponent, AsyncPipe],
  templateUrl: './travel-plans-list.component.html',
  styleUrl: './travel-plans-list.component.scss',
})
export class TravelPlansListComponent implements OnInit {
  $selectedCitiesList!: Observable<Place[]>;
  constructor(private travelPlannerService: TravelPlannerService) {}

  ngOnInit(): void {
    this.$selectedCitiesList = this.travelPlannerService.$selectedCitiesList;
  }
}
