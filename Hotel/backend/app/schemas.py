from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class UserLogin(BaseModel):
    name: str
    mobile: str

class ManagerLogin(BaseModel):
    username: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

class MenuItemSchema(BaseModel):
    id: int
    name: str
    description: str
    price: float
    image_url: str
    is_veg: bool
    is_available: bool
    category_id: int
    class Config: from_attributes = True

class OrderItemCreate(BaseModel):
    menu_item_id: int
    quantity: int

class OrderCreate(BaseModel):
    table_id: int
    items: List[OrderItemCreate]
    special_instructions: Optional[str] = None

class OrderUpdate(BaseModel):
    status: str

class FeedbackCreate(BaseModel):
    rating: int = Field(..., ge=1, le=5)
    comments: Optional[str] = None