# ClothStore (React Native + Django + Postgres)

A minimal end-to-end starter to sell clothes with:
- **Frontend:** React Native (Expo)
- **Backend:** Django + Django REST Framework + JWT
- **Database:** PostgreSQL

---

## Quick Start (Docker for DB + Backend)

1) From the project root:
```bash
docker compose up --build
```
- PostgreSQL starts on port **5432**.
- Django backend starts on **http://localhost:8000**.

2) Seed a demo product (optional):
```bash
docker exec -it clothstore_backend python manage.py shell
```
```python
from shop.models import Product, ProductVariant
p = Product.objects.create(name="Classic Tee", slug="classic-tee", price=799.00, cover_image="https://picsum.photos/400")
ProductVariant.objects.create(product=p, color="Black", size="M", stock=10)
ProductVariant.objects.create(product=p, color="White", size="L", stock=8)
```

3) Run the React Native (Expo) app:
```bash
cd frontend
npm install
npm run start
```
- Android emulator: set API base URL to `http://10.0.2.2:8000` in `src/api/api.js`
- iOS simulator: use `http://127.0.0.1:8000`
- Physical device: use `http://<your-LAN-IP>:8000`

---

## Run Backend Locally (without Docker)

1) Install PostgreSQL locally, create DB & user:
```bash
createdb clothstore
createuser clothuser -P   # set password to clothpass
# Or with psql:
# CREATE USER clothuser WITH PASSWORD 'clothpass';
# CREATE DATABASE clothstore OWNER clothuser;
```

2) Backend setup:
```bash
cd backend
python -m venv venv
source venv/bin/activate     # Windows: venv\Scripts\activate
pip install -r requirements.txt
export DJANGO_SECRET_KEY=dev
export POSTGRES_DB=clothstore
export POSTGRES_USER=clothuser
export POSTGRES_PASSWORD=clothpass
export POSTGRES_HOST=localhost
export POSTGRES_PORT=5432
python manage.py migrate
python manage.py runserver
```

3) Frontend:
```bash
cd ../frontend
npm install
npm run start
```

---

## Useful Operations (Step-by-step)

### 1) Create a superuser and use Django Admin
```bash
docker exec -it clothstore_backend python manage.py createsuperuser
# visit http://localhost:8000/admin/
```
From admin you can add **Products** and **Product Variants** easily.

### 2) Register / Login (JWT) from CLI
Register:
```bash
curl -X POST http://localhost:8000/api/auth/register/   -H "Content-Type: application/json"   -d '{"username":"alice","email":"alice@example.com","password":"alicepass"}'
```
Login:
```bash
curl -X POST http://localhost:8000/api/auth/login/   -H "Content-Type: application/json"   -d '{"username":"alice","password":"alicepass"}'
```
Refresh token:
```bash
curl -X POST http://localhost:8000/api/auth/refresh/   -H "Content-Type: application/json"   -d '{"refresh":"<your-refresh-token>"}'
```

### 3) Products API
List:
```bash
curl http://localhost:8000/api/products/
```
Detail by slug:
```bash
curl http://localhost:8000/api/products/classic-tee/
```

### 4) Cart API
Add to cart (requires Bearer token):
```bash
curl -X POST http://localhost:8000/api/cart/   -H "Authorization: Bearer <access-token>"   -H "Content-Type: application/json"   -d '{"variant": 1, "quantity": 1}'
```
Get cart:
```bash
curl -H "Authorization: Bearer <access-token>" http://localhost:8000/api/cart/
```
Remove item:
```bash
curl -X DELETE -H "Authorization: Bearer <access-token>" "http://localhost:8000/api/cart/?item_id=<ID>"
```

### 5) Checkout
```bash
curl -X POST -H "Authorization: Bearer <access-token>" http://localhost:8000/api/checkout/
```

### 6) Add a new Product (via code)
```python
from shop.models import Product, ProductVariant
p = Product.objects.create(name="Denim Jacket", slug="denim-jacket", price=1999.00, cover_image="https://picsum.photos/400")
ProductVariant.objects.create(product=p, color="Blue", size="M", stock=5)
ProductVariant.objects.create(product=p, color="Blue", size="L", stock=2)
```

### 7) Make model changes
- Edit models in `backend/shop/models.py`
- Run:
```bash
docker exec -it clothstore_backend python manage.py makemigrations
docker exec -it clothstore_backend python manage.py migrate
```

### 8) Point the app to a device
- Find your machine’s IP (e.g. `192.168.1.50`)
- Set `frontend/src/api/api.js` baseURL to `http://192.168.1.50:8000`
- Ensure phone and computer are on the same Wi‑Fi
- Run `npm run start` and scan the QR

### 9) Production tips
- Use a real secret key and turn `DJANGO_DEBUG=0`
- Use Gunicorn/Uvicorn behind Nginx for the backend
- Use Expo EAS to build Android/iOS release apps
- Use Postgres in a managed service or Docker with backups

### 10) Extend the project
- **Addresses & shipping:** add an `Address` model, attach to `Order`
- **Payments (Stripe):** create `/api/payment/create-intent/`, confirm on client
- **Filters & pagination:** add query params `?q=shirt&size=M&color=Black&page=2`
- **Images:** upload to S3/Cloudinary, store URL on `Product`
- **Reviews & ratings:** new model related to `Product` and `User`

Enjoy building! ✨
