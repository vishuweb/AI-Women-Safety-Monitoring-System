import os
import uvicorn
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
from dotenv import load_dotenv

# Load configurations
load_dotenv()

app = FastAPI(
    title="Aegis Shield AI Safety Service",
    description="Microservice containing ML threat modeling and voice stress analysis classifiers",
    version="1.0.0"
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, lock down to the express server url
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request schema for telemetry evaluation
class TelemetryData(BaseModel):
    user_id: str = ""
    latitude: float
    longitude: float
    speed: float = 0.0
    heading: float = 0.0
    accuracy: float = 0.0

@app.get("/")
def read_root():
    return {
        "status": "online",
        "service": "safety-monitoring-ai",
        "ml_models_loaded": ["voice_stress_v1", "anomaly_path_v2"]
    }

@app.post("/api/v1/analyze/audio")
async def analyze_audio(
    file: UploadFile = File(...),
    user_id: Optional[str] = Form(None)
):
    """
    Endpoint for future ML integration to perform Speech Emotion Recognition (SER)
    and detect distress characteristics (screaming, high-pitch frequencies, crying, noise).
    """
    try:
        # Check audio type validity
        if not file.content_type.startswith("audio/"):
            raise HTTPException(status_code=400, detail="Invalid file type. Only audio format is permitted")
        
        # Read file contents (future step: feed binary to model)
        _contents = await file.read()
        
        # Mock analysis outputs
        # In future, feed file contents to loaded Librosa / PyTorch model
        return {
            "success": True,
            "filename": file.filename,
            "user_id": user_id,
            "threat_level": 4, # Scale 0 to 5
            "classification": "screaming_high_stress",
            "confidence_score": 0.912,
            "is_anomaly": True
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Audio analysis failure: {str(e)}")

@app.post("/api/v1/analyze/telemetry")
async def analyze_telemetry(data: TelemetryData):
    """
    Endpoint for evaluating movement patterns, deviations from common routes,
    or rapid acceleration/deceleration anomalies.
    """
    # Mock anomaly detection logic
    # In future, compute routing distance anomalies using spatial graphs
    is_anomalous_movement = False
    threat_level = 0

    if data.speed > 80.0: # Mock simple high-speed check
        is_anomalous_movement = True
        threat_level = 2

    return {
        "success": True,
        "is_anomalous_movement": is_anomalous_movement,
        "threat_level": threat_level,
        "confidence_score": 0.85
    }

if __name__ == "__main__":
    port = int(os.getenv("PORT", 8000))
    host = os.getenv("HOST", "0.0.0.0")
    uvicorn.run("main:app", host=host, port=port, reload=True)
