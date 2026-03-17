from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

# --- Produits ---
class ProductBase(BaseModel):
    name: str
    description: Optional[str] = None
    price: float
    stock: int = 0

class ProductCreate(ProductBase):
    pass

class ProductOut(ProductBase):
    id: int
    class Config:
        from_attributes = True

# --- Commandes ---
class OrderBase(BaseModel):
    customer_name: str
    customer_email: str
    product_id: int
    quantity: int

class OrderCreate(OrderBase):
    pass

class OrderOut(OrderBase):
    id: int
    status: str
    created_at: datetime
    class Config:
        from_attributes = True