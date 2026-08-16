# Eltorky — Appointment Management Web Application

Eltorky is a TypeScript web application designed around customer appointment booking and configurable business content. The project combines a responsive booking experience with administrative interfaces for content, service, and schedule management.

## What It Demonstrates

- Component-based frontend development with React and TypeScript.
- Booking-oriented user flows for mobile and desktop users.
- Administrative interfaces for content, branding, services, prices, and availability.
- Client-side routing, responsive design, and reusable interface components.
- Firebase integration for application data and synchronised content where configured.

## Technology

| Area | Technology |
|---|---|
| Frontend | React, TypeScript, Tailwind CSS |
| Interaction | React Router, Framer Motion, Lucide icons |
| Data integration | Firebase services where configured |
| Delivery | Modern Node.js development and production build workflow |

## Project Structure

```text
src/
├─ components/     # booking, administration, layout, and content components
├─ context/        # application content state
├─ App.tsx         # application composition
└─ index.tsx       # application entry point
```

## Run Locally

```bash
npm install
npm start
```

Create and use your own local configuration for any external services. Do not publish administrative passwords, Firebase credentials, payment details, or personal customer data.

## Project Scope

Maintained as a personal technical portfolio project by Ahmed Hussien Attia. It demonstrates TypeScript application structure, product-oriented UI flows, configurable content, and responsive frontend development.

## Limitations and Next Steps

Before a production deployment, authentication, booking persistence, payment handling, and administrator access controls should be independently configured, tested, and reviewed. Future work can add automated tests, server-side validation, role-based administration, and a documented deployment process.
