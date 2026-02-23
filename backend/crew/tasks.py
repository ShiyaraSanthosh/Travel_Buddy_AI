from crewai import Task, Crew
from backend.crew.agent import travel_agent
from backend.models.request import TravelResponse

generate_travel_plan_task = Task(
    description=(
        "Create a comprehensive travel plan for {destination} on the date {travel_date} "
        "with a {budget_type} budget. The group size is {group_size} and the travel style is {travel_style}. "
        "Your plan must include the weather, attractions, hotel recommendations, a 3-day itinerary, "
        "budget estimation, local tips, food suggestions, and map links. "
        "CRITICAL LINK RULES:\n"
        "1. For hero_image_url and image_gallery, just return an empty string and empty list. The system will populate these using the Unsplash API automatically.\n"
        "2. For all Google Maps links (hotels, attractions), NEVER generate fake shortened links (like goo.gl). ALWAYS use this exact format: 'https://www.google.com/maps/search/?api=1&query=LOCATION_NAME'.\n"
    ),
    expected_output="A structured JSON containing weather, places, hotels, itinerary, budget estimation, local tips, food, and maps.",
    agent=travel_agent,
    output_pydantic=TravelResponse,
)

travel_crew = Crew(
    agents=[travel_agent],
    tasks=[generate_travel_plan_task],
    verbose=True,
    output_log_file="backend/logs/verbose.log"
)
