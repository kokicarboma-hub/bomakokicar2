# Boma Kokičar - API Contracts & Backend Integration

## 1. Mock data to replace
**File:** `/app/frontend/src/mock.js`
- `products` array → fetch from `GET /api/products`
- Auth mock in `AuthContext.jsx` → real API calls

## 2. API Endpoints (all prefixed with `/api`)

### Auth
- `POST /api/auth/register` body: `{name, email, password}` → `{token, user}`
- `POST /api/auth/login` body: `{email, password}` → `{token, user}`
- `GET /api/auth/me` (Bearer token) → `{user}`

### Products
- `GET /api/products` → `[{id, name, description, price, unit, image}]`

### Orders
- `POST /api/orders` body: `{customer:{name,email,phone,address,city,note}, items:[{id,name,price,unit,quantity}], total, payment}` → `{id, status, created_at}` (works for anonymous + authenticated)
- `GET /api/orders/mine` (Bearer) → list of user's orders
- `GET /api/admin/orders` (Bearer admin) → all orders
- `PATCH /api/admin/orders/{id}/status` (Bearer admin) body: `{status}` → updated order

### Status values
- `nova` (new) | `potvrdjena` (confirmed) | `isporucena` (delivered) | `otkazana` (cancelled)

## 3. Admin
- Admin = user with email `kokicarboma@gmail.com` (auto-detected via `ADMIN_EMAIL` env var)
- Field `is_admin` on user doc
- Admin panel route: `/admin` on frontend

## 4. Data Models (MongoDB)

### users
```
{ id (uuid str), name, email, password_hash, is_admin (bool), created_at }
```

### orders
```
{
  id (uuid str),
  user_id (str | null),
  customer: { name, email, phone, address, city, note },
  items: [{ id, name, price, unit, quantity }],
  total (int),
  payment ("gotovina"|"kartica"|"uplatnica"),
  status ("nova"|"potvrdjena"|"isporucena"|"otkazana"),
  created_at (datetime)
}
```

## 5. Frontend Integration
- `AuthContext`: real `login`/`register` via API, store JWT in localStorage as `bk_token`
- `OrderForm.submit()`: POST to `/api/orders` with cart items + form data
- New page `/admin`: shows orders list, status dropdown, only accessible if `user.is_admin`
- Products component: fetch from API on mount (with fallback to mock if empty DB)

## 6. Notes
- Background-friendly: order POST returns immediately after DB write (fast)
- No email integration in this phase
- Use uuid strings (NOT MongoDB ObjectId) for all IDs to keep JSON-friendly
