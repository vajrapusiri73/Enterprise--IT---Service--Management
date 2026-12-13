from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="Enterprise ITSM AI Triage Service")


class TicketRequest(BaseModel):
    title: str


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/analyze")
def analyze_ticket(ticket: TicketRequest):
    text = ticket.title.lower()

    if any(k in text for k in ["vpn", "wi-fi", "wifi", "network", "dns", "internet"]):
        category = "Network & Connectivity"
        suggested_priority = "High"
        resolution = "Verify VPN/Wi-Fi gateway health, flush DNS cache, and check access point logs."
    elif any(k in text for k in ["sso", "login", "password", "auth", "access", "locked"]):
        category = "Identity & Access"
        suggested_priority = "Critical"
        resolution = "Check IdP/SSO token logs, verify user directory status, and reset MFA session."
    elif any(k in text for k in ["laptop", "dock", "monitor", "keyboard", "hardware", "macbook"]):
        category = "Hardware & Assets"
        suggested_priority = "Low"
        resolution = "Check spare inventory in IT Assets and assign a replacement unit."
    else:
        category = "General IT Support"
        suggested_priority = "Medium"
        resolution = "Assign to L1 Service Desk for initial diagnostics."

    return {
        "category": category,
        "suggested_priority": suggested_priority,
        "recommended_action": resolution,
    }