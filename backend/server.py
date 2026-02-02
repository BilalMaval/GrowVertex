from fastapi import FastAPI, APIRouter, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import List, Optional
from datetime import datetime, timezone
from dotenv import load_dotenv
from pathlib import Path
import os
import uuid
import logging

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="GrowVertex API")
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Models
class ContactForm(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: Optional[str] = None
    company: Optional[str] = None
    message: str
    service_interest: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactFormCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    company: Optional[str] = None
    message: str
    service_interest: Optional[str] = None

class BlogPost(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    slug: str
    content: str
    excerpt: str
    author: str = "GrowVertex Team"
    featured_image: Optional[str] = None
    seo_title: Optional[str] = None
    seo_description: Optional[str] = None
    keywords: List[str] = []
    published: bool = False
    published_at: Optional[datetime] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class BlogPostCreate(BaseModel):
    title: str
    slug: str
    content: str
    excerpt: str
    author: Optional[str] = "GrowVertex Team"
    featured_image: Optional[str] = None
    seo_title: Optional[str] = None
    seo_description: Optional[str] = None
    keywords: List[str] = []
    published: bool = False

class ChatMessage(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str
    suggestions: List[str] = []

class LeadMagnetDownload(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    company: Optional[str] = None
    resource_type: str  # "roi_calculator" or "seo_checklist"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class LeadMagnetDownloadCreate(BaseModel):
    name: str
    email: EmailStr
    company: Optional[str] = None
    resource_type: str

# Chatbot knowledge base
CHATBOT_RESPONSES = {
    "ai automation": "AI automation helps local businesses streamline operations, reduce manual work, and improve efficiency. We implement custom solutions including lead capture automation, CRM integration, chatbots, and workflow automation. Would you like to know about specific automation solutions?",
    "local seo": "Our local SEO services help businesses rank higher in Google Maps and local search results. We optimize Google Business Profiles, manage local citations, implement location-based keywords, and track local rankings. This drives more local customers to your business.",
    "pricing": "Our pricing is customized based on your specific needs and business size. We offer packages for AI automation, local SEO, website development, and CRM integration. Schedule a free consultation to get a detailed quote tailored to your business.",
    "services": "GrowVertex offers: 1) AI Automation for lead generation and workflows, 2) Local SEO for Google Maps visibility, 3) Custom Website Development with SEO optimization, 4) CRM & Marketing Automation. All designed specifically for local businesses in the USA & Canada.",
    "benefits": "Benefits include: Automated lead capture & follow-up, reduced manual work by up to 70%, improved local search rankings, 24/7 AI chatbot support, better customer engagement, and measurable ROI tracking. Most clients see results within 30-60 days.",
    "how it works": "Our process: 1) Free consultation to understand your needs, 2) Custom automation strategy development, 3) Implementation & integration with your existing tools, 4) Training & handoff, 5) Ongoing optimization & support. We handle everything from start to finish.",
    "industries": "We work with various local businesses including home services, medical & dental practices, real estate agencies, law firms, contractors, salons, gyms, professional services, and multi-location businesses across USA & Canada.",
    "timeline": "Typical implementation takes 2-4 weeks depending on complexity. Simple chatbot & form automation can be live within a week. Full CRM integration and advanced workflows take 3-4 weeks. We provide regular updates throughout the process.",
    "support": "We provide ongoing support including system monitoring, performance optimization, monthly reporting, and unlimited email support. Premium plans include priority phone support and quarterly strategy sessions.",
    "default": "I'm here to help you learn about AI automation for local businesses! I can answer questions about our services, pricing, benefits, and how we help businesses like yours grow. What would you like to know?"
}

# Routes
@api_router.get("/")
async def root():
    return {"message": "GrowVertex API - AI Automation for Local Businesses"}

@api_router.post("/contact", response_model=ContactForm)
async def submit_contact_form(input: ContactFormCreate):
    """Submit contact form"""
    try:
        contact_dict = input.model_dump()
        contact_obj = ContactForm(**contact_dict)
        
        doc = contact_obj.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        
        await db.contacts.insert_one(doc)
        logger.info(f"Contact form submitted: {contact_obj.email}")
        
        return contact_obj
    except Exception as e:
        logger.error(f"Error submitting contact form: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to submit contact form")

@api_router.get("/contacts", response_model=List[ContactForm])
async def get_contacts():
    """Get all contact form submissions (admin only in production)"""
    try:
        contacts = await db.contacts.find({}, {"_id": 0}).sort("created_at", -1).to_list(100)
        
        for contact in contacts:
            if isinstance(contact['created_at'], str):
                contact['created_at'] = datetime.fromisoformat(contact['created_at'])
        
        return contacts
    except Exception as e:
        logger.error(f"Error fetching contacts: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch contacts")

@api_router.post("/blog", response_model=BlogPost)
async def create_blog_post(input: BlogPostCreate):
    """Create a new blog post"""
    try:
        blog_dict = input.model_dump()
        blog_obj = BlogPost(**blog_dict)
        
        if blog_obj.published and not blog_obj.published_at:
            blog_obj.published_at = datetime.now(timezone.utc)
        
        doc = blog_obj.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        doc['updated_at'] = doc['updated_at'].isoformat()
        if doc['published_at']:
            doc['published_at'] = doc['published_at'].isoformat()
        
        await db.blog_posts.insert_one(doc)
        logger.info(f"Blog post created: {blog_obj.title}")
        
        return blog_obj
    except Exception as e:
        logger.error(f"Error creating blog post: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to create blog post")

@api_router.get("/blog", response_model=List[BlogPost])
async def get_blog_posts(published_only: bool = True):
    """Get all blog posts"""
    try:
        query = {"published": True} if published_only else {}
        posts = await db.blog_posts.find(query, {"_id": 0}).sort("created_at", -1).to_list(100)
        
        for post in posts:
            if isinstance(post['created_at'], str):
                post['created_at'] = datetime.fromisoformat(post['created_at'])
            if isinstance(post['updated_at'], str):
                post['updated_at'] = datetime.fromisoformat(post['updated_at'])
            if post.get('published_at') and isinstance(post['published_at'], str):
                post['published_at'] = datetime.fromisoformat(post['published_at'])
        
        return posts
    except Exception as e:
        logger.error(f"Error fetching blog posts: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch blog posts")

@api_router.get("/blog/{slug}", response_model=BlogPost)
async def get_blog_post(slug: str):
    """Get a single blog post by slug"""
    try:
        post = await db.blog_posts.find_one({"slug": slug}, {"_id": 0})
        
        if not post:
            raise HTTPException(status_code=404, detail="Blog post not found")
        
        if isinstance(post['created_at'], str):
            post['created_at'] = datetime.fromisoformat(post['created_at'])
        if isinstance(post['updated_at'], str):
            post['updated_at'] = datetime.fromisoformat(post['updated_at'])
        if post.get('published_at') and isinstance(post['published_at'], str):
            post['published_at'] = datetime.fromisoformat(post['published_at'])
        
        return post
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching blog post: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch blog post")

@api_router.post("/chat", response_model=ChatResponse)
async def chat(message: ChatMessage):
    """Simple rule-based chatbot"""
    try:
        query = message.message.lower()
        
        # Find matching response
        response_text = CHATBOT_RESPONSES["default"]
        suggestions = [
            "Tell me about AI automation",
            "How does local SEO work?",
            "What are your services?",
            "What industries do you serve?"
        ]
        
        for key, response in CHATBOT_RESPONSES.items():
            if key in query:
                response_text = response
                if key == "services":
                    suggestions = [
                        "Tell me about AI automation",
                        "What is local SEO?",
                        "How does website development work?",
                        "Schedule a consultation"
                    ]
                elif key == "pricing":
                    suggestions = [
                        "What services do you offer?",
                        "How long does implementation take?",
                        "Schedule a free consultation",
                        "Tell me about support"
                    ]
                break
        
        return ChatResponse(response=response_text, suggestions=suggestions)
    except Exception as e:
        logger.error(f"Error processing chat: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to process chat message")

@api_router.post("/webhooks/calendly")
async def calendly_webhook(request: Request):
    """Handle Calendly webhooks"""
    try:
        body = await request.json()
        event_type = body.get("event")
        payload = body.get("payload", {})
        
        logger.info(f"Received Calendly webhook: {event_type}")
        
        if event_type == "invitee.created":
            # Store booking in database
            invitee = payload.get("invitee", {})
            event = payload.get("event", {})
            
            booking = {
                "id": str(uuid.uuid4()),
                "name": invitee.get("name"),
                "email": invitee.get("email"),
                "calendly_event_uri": event.get("uri"),
                "event_type": event.get("name"),
                "created_at": datetime.now(timezone.utc).isoformat()
            }
            
            await db.bookings.insert_one(booking)
            logger.info(f"Booking stored: {invitee.get('email')}")
        
        return {"status": "success"}
    except Exception as e:
        logger.error(f"Error processing webhook: {str(e)}")
        return {"status": "error", "message": str(e)}

@api_router.post("/lead-magnet", response_model=LeadMagnetDownload)
async def download_lead_magnet(input: LeadMagnetDownloadCreate):
    """Track lead magnet downloads"""
    try:
        download_dict = input.model_dump()
        download_obj = LeadMagnetDownload(**download_dict)
        
        doc = download_obj.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        
        await db.lead_magnet_downloads.insert_one(doc)
        logger.info(f"Lead magnet download: {download_obj.email} - {download_obj.resource_type}")
        
        return download_obj
    except Exception as e:
        logger.error(f"Error tracking lead magnet: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to process download")

# Include router
app.include_router(api_router)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
