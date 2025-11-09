import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { CityPlace, Place, TravelPlansCity } from '../iterfaces/place.interface';

@Injectable({
  providedIn: 'root',
})
export class TravelPlannerService {
  private readonly TRAVEL_PLANS = 'travelsPlans';
  private selectedCitiesList = new BehaviorSubject<TravelPlansCity[]>(
    this.getFromLocalStorage(this.TRAVEL_PLANS) || []
  );
  $selectedCitiesList = this.selectedCitiesList.asObservable();
  constructor(private http: HttpClient) {}

  getCities(cityName: string): Observable<Place[]> {
    return this.http.get<Place[]>(`search?q=${cityName}&format=json&limit=5`);
  }

  getPlacesByCity(cityName: string, placeName: string): Observable<Place[]> {
    return this.http.get<Place[]>(`search?q=${placeName + '+' + cityName}&format=json&limit=5`);
  }

  addCityToList(city: Place) {
    const newList = [...this.selectedCitiesList.getValue(), city];
    this.selectedCitiesList.next(newList);
    this.setToLocalStorage(this.TRAVEL_PLANS, newList);
  }

  removeCityFromList(city: Place) {
    const newList = this.selectedCitiesList
      .getValue()
      .filter(place => place.place_id !== city.place_id);

    this.setToLocalStorage(this.TRAVEL_PLANS, newList);
    this.selectedCitiesList.next(newList);
  }

  addPlaceToCityList(city: Place, place: CityPlace) {
    const newList = this.selectedCitiesList.getValue().map(cityItem => {
      if (city.place_id === cityItem.place_id) {
        return {
          ...cityItem,
          places: [...(Array.isArray(cityItem.places) ? cityItem.places : []), place],
        };
      }
      return cityItem;
    });

    this.setToLocalStorage(this.TRAVEL_PLANS, newList);
    this.selectedCitiesList.next(newList);
  }

  removePlaceFromCityList(city: Place, deletePlace: CityPlace) {
    const newList = this.selectedCitiesList.getValue().map(cityItem => {
      if (city.place_id === cityItem.place_id) {
        return {
          ...cityItem,
          places:
            cityItem.places &&
            cityItem.places.filter(place => place.placeName !== deletePlace.placeName),
        };
      }
      return cityItem;
    });

    this.setToLocalStorage(this.TRAVEL_PLANS, newList);
    this.selectedCitiesList.next(newList);
  }

  editPlaceFromCityList(city: Place, editPlace: CityPlace, newValue: CityPlace) {
    const newList = this.selectedCitiesList.getValue().map(cityItem => {
      if (city.place_id === cityItem.place_id) {
        return {
          ...cityItem,
          places:
            cityItem.places &&
            cityItem.places.map(place => {
              if (place.placeName === editPlace.placeName) {
                return newValue;
              }
              return place;
            }),
        };
      }
      return cityItem;
    });

    this.setToLocalStorage(this.TRAVEL_PLANS, newList);
    this.selectedCitiesList.next(newList);
  }

  private setToLocalStorage(key: string, value: any) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  private getFromLocalStorage(key: string) {
    const result = localStorage.getItem(key) === null ? '[]' : localStorage.getItem(key);
    return JSON.parse(result as string);
  }
}
