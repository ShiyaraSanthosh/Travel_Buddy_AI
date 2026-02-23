from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os
import uvicorn
from contextlib import redirect_stdout, redirect_stderr
import httpx

async def fetch_unsplash_images(destination: str, limit: int = 5):
    access_key = "3VueJNehO8N9uN3dcYcrNZHMwDpYm9FVtrjnl8WAB_o"
    url = f"https://api.unsplash.com/search/photos?query={destination} travel&client_id={access_key}&per_page={limit}&orientation=landscape"
    async with httpx.AsyncClient() as client:
        try:
            resp = await client.get(url)
            if resp.status_code == 200:
                data = resp.json()
                return [img["urls"]["regular"] for img in data.get("results", [])]
        except Exception as e:
            print(f"Unsplash error: {e}")
    return []

from backend.crew.tasks import travel_crew
from backend.models.request import TravelRequest

app = FastAPI(title="TravelBuddy AI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

os.makedirs("backend/logs", exist_ok=True)
LOG_FILE = "backend/logs/verbose.log"

@app.post("/generate-plan")
async def generate_plan(req: TravelRequest):
    print(f"--- Starting plan generation for {req.destination} on {req.travel_date} ({req.budget_type}) ---")
    inputs = {
        "destination": req.destination,
        "travel_date": req.travel_date,
        "budget_type": req.budget_type,
        "travel_style": req.travel_style,
        "group_size": req.group_size
    }
    
    # Append a generic start message to the log file so the frontend has something immediately
    with open(LOG_FILE, "a", encoding="utf-8") as f:
        f.write(f"\n--- Starting plan generation for {req.destination} on {req.travel_date} ({req.budget_type}, {req.travel_style}, {req.group_size}) ---\n")

    try:
        result = travel_crew.kickoff(inputs=inputs)
        print("--- Finished plan generation ---")
        
        if hasattr(result, "pydantic") and result.pydantic:
            resp_dict = result.pydantic.model_dump()
        elif hasattr(result, "json_dict") and result.json_dict:
            resp_dict = result.json_dict
        else:
            resp_dict = result
            
        # Fetch Unsplash images
        images = await fetch_unsplash_images(req.destination)
        if images and len(images) > 0:
            resp_dict["hero_image_url"] = images[0]
            if len(images) > 1:
                resp_dict["image_gallery"] = images[1:]
        else:
            # Fallback 1: Wikimedia Commons guess for the destination
            clean_dest = req.destination.replace(" ", "_").title()
            resp_dict["hero_image_url"] = f"https://commons.wikimedia.org/wiki/Special:FilePath/{clean_dest}.jpg?width=1600"
            
            # Fallback 2: Deterministic seeded images using Picsum so the gallery still looks full
            resp_dict["image_gallery"] = [
                f"https://picsum.photos/seed/{clean_dest}1/800/800",
                f"https://picsum.photos/seed/{clean_dest}2/800/800",
                f"https://picsum.photos/seed/{clean_dest}3/800/800",
                f"https://picsum.photos/seed/{clean_dest}4/800/800"
            ]

        return resp_dict
    except Exception as e:
        print(f"Error during execution: {str(e)}")
        return {"error": str(e)}

@app.get("/logs")
async def get_logs():
    if os.path.exists(LOG_FILE):
        with open(LOG_FILE, "r", encoding="utf-8") as f:
            return {"logs": f.read()}
    return {"logs": "No logs found yet."}

if __name__ == "__main__":
    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)
