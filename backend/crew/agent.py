import os
from dotenv import load_dotenv
from crewai import Agent, LLM

load_dotenv()
llm = LLM(
    model="gpt-4o-mini",
    temperature=0.7,
    api_key=os.getenv("OPENAI_API_KEY")
)

travel_agent = Agent(
    role="Expert Travel Guide",
    goal="Create the best travel itineraries and recommendations based on user input.",
    backstory="You are a seasoned traveler with extensive knowledge of global destinations, budgets, and itineraries.",
    verbose=True,
    allow_delegation=False,
    llm=llm
)
