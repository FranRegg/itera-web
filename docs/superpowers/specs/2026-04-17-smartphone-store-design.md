# Smartphone Store Landing + Admin (MVP) Design Spec

## Problem and Goal
Build a premium one-page smartphone storefront inspired by Apple design language, with Iterarg-style direct purchase intent via WhatsApp, plus a simple admin view to manage products.

The MVP must be:
- visually minimal and high-end
- fully responsive (mobile-first)
- operational without backend (local persistence)

## Scope
### In Scope
- Public SPA landing with sections: Inicio, Productos Destacados, Marcas, Contacto
- Product catalog cards with: nombre, capacidad, precio, imagen
- Per-product CTA: "Consultar por WhatsApp"
- WhatsApp deep link with prefilled message
- Admin route with simple password gate
- Admin CRUD: add, edit, delete products
- Persistence in `localStorage`

### Out of Scope (MVP)
- Checkout/cart flow
- Payment integration
- Multi-user auth/roles
- Backend/API/database

## Technical Approach
- **Framework:** React
- **Styling:** Tailwind CSS
- **Architecture:** SPA with lightweight routing (`/` and `/admin`)
- **State:** shared product state via context/provider
- **Persistence:** `localStorage` with seed fallback
- **Typography:** Inter (weight-based hierarchy)
- **Visual system:** white/light gray neutral palette, soft shadows, restrained transitions

## Information Architecture
### Public Route `/`
1. Navbar (anchors)
2. Hero
3. Featured Products grid
4. Brand strip (iPhone, Samsung, Xiaomi)
5. Contact section
6. Footer

### Admin Route `/admin`
1. Password gate
2. Product table/list
3. Add/edit form modal
4. Delete confirmation

## Component Design
- `Navbar`: sticky/top navigation with smooth anchor scroll
- `Hero`: dominant smartphone visual + strong short headline + concise supporting text
- `ProductGrid`: responsive cards with focus on product photo
- `ProductCard`: name, capacity, price, WhatsApp CTA
- `BrandStrip`: visual brand chips/logos
- `ContactSection`: direct contact and support info
- `AdminLogin`: simple password entry gate
- `AdminProductTable`: catalog management list
- `ProductFormModal`: shared form for create/update

## Data Model
```ts
type Product = {
  id: string
  name: string
  brand: 'iPhone' | 'Samsung' | 'Xiaomi'
  capacity: string
  price: number
  image: string
  featured: boolean
}
```

## Data Flow
1. Load initial seed products from local module.
2. On app start:
   - if `localStorage.products` exists, hydrate from storage
   - else use seed data
3. Admin CRUD mutates product state and persists to `localStorage`.
4. Public grid reads from the same shared state.

## WhatsApp Integration
- Base number: `543413055256`
- URL pattern:
  `https://wa.me/543413055256?text=${encodeURIComponent("Hola, me interesa el " + product.name + " que vi en la web")}`
- Message is generated dynamically per selected product.
- Open in new tab/window.

## UX/UI Rules
- Minimal surfaces, generous whitespace, reduced visual noise
- Soft card shadows, no heavy borders
- Subtle hover animations (`transform` + opacity/elevation)
- Smooth scroll behavior
- Accent color reserved primarily for CTA button
- Consistent product image treatment (transparent/clean background, homogeneous lighting)

## Responsive Behavior
- Mobile-first layout by default
- Product grid scales from 1 column (mobile) to multiple columns (tablet/desktop)
- Hero typography and image scale fluidly by breakpoint
- Touch-friendly spacing and CTA sizing on small screens

## Validation and Error Handling
- Admin form validation:
  - required fields
  - positive numeric price
  - valid image URL
- Clear inline error messages in UI
- Delete action requires explicit confirmation
- No silent failures for persistence operations

## Security Notes (MVP)
- Admin access is UX-gated with a single password in frontend config
- Session stored in `sessionStorage`
- This is not strong security; intended only for MVP/internal operation

## Quality Criteria
- Fast first load and smooth scrolling experience
- Visual consistency across products and sections
- Working WhatsApp CTA for every product
- Admin CRUD persists after page reload
- Clean behavior across common mobile and desktop widths

## Implementation Boundaries
This spec intentionally optimizes for launch speed and visual quality. It leaves backend hardening and real authentication for a future phase.
