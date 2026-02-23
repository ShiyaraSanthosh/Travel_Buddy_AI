from pydantic import BaseModel
from typing import List

class TravelRequest(BaseModel):
    destination: str
    travel_date: str
    budget_type: str
    travel_style: str
    group_size: str

class WeatherInfo(BaseModel):
    temperature: str
    conditions: str
    humidity: str
    sunrise_sunset: str
    clothing_advice: str

class Place(BaseModel):
    name: str
    description: str
    suitable_for: str
    estimated_time: str

class Hotel(BaseModel):
    name: str
    price_range: str
    rating: str
    google_maps_link: str

class Itinerary(BaseModel):
    day1: str
    day2: str
    day3: str
    evening_activities: str = ""
    nearby_food_options: str = ""

class BudgetEstimation(BaseModel):
    flight_average_cost: str
    hotel_total: str
    food_per_day: str
    internal_transport: str
    total_estimated_cost: str

class LocalTip(BaseModel):
    tip_category: str
    details: str

class FoodPlace(BaseModel):
    name: str
    cuisine_type: str
    price_range: str

class MapLinks(BaseModel):
    destination_map_link: str
    attractions_map_link: str

class TravelResponse(BaseModel):
    destination: str
    hero_image_url: str
    image_gallery: List[str] = []
    weather: WeatherInfo
    places: List[Place]
    hotels: List[Hotel]
    itinerary: Itinerary
    budget_estimation: BudgetEstimation
    local_tips: List[LocalTip]
    food: List[FoodPlace]
    maps: MapLinks
