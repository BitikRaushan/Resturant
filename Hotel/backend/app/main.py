from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
import uvicorn

from .database import engine, Base, get_db
from .models import User, Table, Category, MenuItem, Order, OrderItem, Feedback
from .schemas import UserLogin, ManagerLogin, Token, OrderCreate, OrderUpdate, FeedbackCreate
from .auth.jwt import create_access_token, get_current_user

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Smart Restaurant MVP API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# SEED LOGIC
@app.on_event("startup")
def seed_data():
    db = next(get_db())
    if db.query(Table).count() == 0:
        for i in range(1, 11):
            db.add(Table(table_number=i, status="Available"))
        
        starters = Category(name="Starters")
        mains = Category(name="Main Course")
        db.add_all([starters, mains])
        db.commit()

        db.add_all([
            MenuItem(name="Crispy Spring Rolls", description="Golden fried veggie rolls", price=12.0, image_url="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=80", is_veg=True, category_id=1),
            MenuItem(name="Truffle Fries", description="Hand-cut fries with white truffle oil", price=9.5, image_url="https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=300&q=80", is_veg=True, category_id=1),
            MenuItem(name="Wild Mushroom Risotto", description="Creamy arborio rice with exotic mushrooms", price=24.0, image_url="https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=300&q=80", is_veg=True, category_id=2),
            MenuItem(name="Pan-Seared Salmon", description="Fresh Atlantic salmon with asparagus", price=29.0, image_url="https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=300&q=80", is_veg=False, category_id=2)
        ])
        db.commit()

@app.post("/api/customer/login", response_model=Token)
def customer_login(payload: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.mobile == payload.mobile).first()
    if not user:
        user = User(name=payload.name, mobile=payload.mobile, role="customer")
        db.add(user)
        db.commit()
        db.refresh(user)
    token = create_access_token({"sub": str(user.id), "role": user.role, "name": user.name})
    return {"access_token": token, "token_type": "bearer"}

@app.post("/api/manager/login", response_model=Token)
def manager_login(payload: ManagerLogin):
    if payload.username == "admin" and payload.password == "admin123":
        token = create_access_token({"sub": "admin", "role": "manager", "name": "Manager"})
        return {"access_token": token, "token_type": "bearer"}
    raise HTTPException(status_code=400, detail="Invalid credentials")

@app.get("/api/menu")
def get_menu(db: Session = Depends(get_db)):
    categories = db.query(Category).all()
    return [{
        "category": cat.name,
        "items": [{
            "id": item.id, "name": item.name, "description": item.description,
            "price": item.price, "image_url": item.image_url, "is_veg": item.is_veg, "is_available": item.is_available
        } for item in cat.items]
    } for cat in categories]

@app.post("/api/orders")
def place_order(payload: OrderCreate, db: Session = Depends(get_db), current_user: dict = Depends(get_current_user)):
    order = Order(table_id=payload.table_id, user_id=int(current_user["sub"]), status="Pending", special_instructions=payload.special_instructions)
    db.add(order)
    db.commit()
    
    total = 0.0
    for item in payload.items:
        menu_item = db.query(MenuItem).filter(MenuItem.id == item.menu_item_id).first()
        if menu_item:
            total += menu_item.price * item.quantity
            db.add(OrderItem(order_id=order.id, menu_item_id=menu_item.id, quantity=item.quantity))
            
    order.total_price = total
    table = db.query(Table).filter(Table.id == payload.table_id).first()
    if table:
        table.status = "Waiting"
    db.commit()
    return {"order_id": order.id, "status": "Confirmed", "total": total}

@app.get("/api/orders")
def get_orders(db: Session = Depends(get_db), current_user: dict = Depends(get_current_user)):
    if current_user["role"] != "manager":
        return db.query(Order).filter(Order.user_id == int(current_user["sub"])).all()
    return db.query(Order).all()

@app.put("/api/orders/{id}")
def update_order_status(id: int, payload: OrderUpdate, db: Session = Depends(get_db), current_user: dict = Depends(get_current_user)):
    if current_user["role"] != "manager":
        raise HTTPException(status_code=403, detail="Forbidden")
    order = db.query(Order).filter(Order.id == id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    order.status = payload.status
    
    table = db.query(Table).filter(Table.id == order.table_id).first()
    if table:
        if payload.status == "Preparing": table.status = "Preparing"
        elif payload.status == "Delivered": table.status = "Eating"
    db.commit()
    return {"message": "Status updated successfully"}

@app.get("/api/dashboard/stats")
def get_dashboard_stats(db: Session = Depends(get_db), current_user: dict = Depends(get_current_user)):
    if current_user["role"] != "manager":
        raise HTTPException(status_code=403, detail="Forbidden")
    
    total_sales = sum([o.total_price for o in db.query(Order).filter(Order.status == "Delivered").all()])
    pending = db.query(Order).filter(Order.status == "Pending").count()
    tables = db.query(Table).all()
    
    return {
        "today_sales": total_sales,
        "pending_orders": pending,
        "tables": [{"id": t.id, "number": t.table_number, "status": t.status} for t in tables]
    }

@app.post("/api/feedback")
def submit_feedback(payload: FeedbackCreate, db: Session = Depends(get_db)):
    fb = Feedback(rating=payload.rating, comments=payload.comments)
    db.add(fb)
    db.commit()
    return {"message": "Thank you for your valuable feedback!"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)