import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AutoCompleteCompleteEvent, AutoCompleteModule } from 'primeng/autocomplete';
import { DatePickerModule } from 'primeng/datepicker';
import { SelectModule } from 'primeng/select';
import { Message } from 'primeng/message';
import { CityPlace, Place } from '../../iterfaces/place.interface';
import { TravelPlannerService } from '../../services/travel-planner.service';
import { Button } from 'primeng/button';

const DURATIONS = ['1 hour', '2 hours', '3 hours', 'Half day', 'Full day'];

@Component({
  selector: 'app-add-new-place-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    AutoCompleteModule,
    DatePickerModule,
    SelectModule,
    Message,
    Button,
  ],
  templateUrl: './add-new-place-form.component.html',
  styleUrl: './add-new-place-form.component.scss',
})
export class AddNewPlaceFormComponent implements OnInit {
  form!: FormGroup;
  formSubmitted = false;
  durations = DURATIONS;
  places: Place[] = [];
  @Input() city!: Place;
  @Input() editPlace?: CityPlace | null = null;
  @Output() isOpenForm = new EventEmitter<boolean>();

  constructor(
    private fb: FormBuilder,
    private travelPlannerService: TravelPlannerService
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    const date = this.editPlace?.date ? new Date(this.editPlace?.date) : new Date();
    this.form = this.fb.group({
      placeName: [this.editPlace?.placeName || '', Validators.required],
      date: [date, Validators.required],
      duration: [this.editPlace?.duration || this.durations[0], Validators.required],
    });
  }

  search(event: AutoCompleteCompleteEvent) {
    this.travelPlannerService
      .getPlacesByCity(this.city.display_name, event.query)
      .subscribe(places => {
        this.places = places;
      });
  }

  isInvalid(controlName: string) {
    const control = this.form.get(controlName);
    return control?.invalid && (control.touched || this.formSubmitted);
  }

  cancel() {
    this.form.reset();
    this.isOpenForm.emit(false);
  }

  save() {
    if (this.form.invalid) {
      return;
    }
    if (this.editPlace) {
      this.travelPlannerService.editPlaceFromCityList(this.city, this.editPlace, this.form.value);
    } else {
      this.travelPlannerService.addPlaceToCityList(this.city, this.form.value);
    }

    this.form.reset();
    this.isOpenForm.emit(false);
  }
}
