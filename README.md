# Varianta Storefront

A React-based e-commerce frontend built to work with the [Varianta REST API](https://github.com/dev9fe8891/varianta).

**Varianta Storefront** is a personal learning and portfolio project focused on building a practical e-commerce application while exploring modern React development patterns, frontend architecture, state management, and API integration.

> **Project status: Work in Progress**
>
> The backend API is deployed and running, but this frontend application is not deployed and does not have a live demo yet. Its current interface is intentionally minimal: most pages use basic HTML with very limited visual styling. The main focus so far has been on application functionality and architecture rather than UI design.

---

## Related Repository

This project is the frontend for the Varianta backend:

- **Frontend:** [dev9fe8891/varianta-storefront](https://github.com/dev9fe8891/varianta-storefront)
- **Backend API:** [dev9fe8891/varianta](https://github.com/dev9fe8891/varianta)

The backend is deployed on a server and is currently live. It provides the REST API consumed by this frontend.

The frontend and backend are maintained as separate projects.

---

## Current Features

The application currently includes the following functionality:

### Product Browsing

- Fetching products and categories from the backend API
- Product listing and product detail pages
- Category-based browsing
- Product filtering and pagination
- Displaying configurable product options and variants

### Shopping Cart

- Adding and removing products
- Updating item quantities
- Persisting cart data in `localStorage`
- Calculating cart totals
- Validating cart items against current backend data
- Detecting unavailable products, price changes, and stock changes
- Notifying users when cart items are no longer available

### Authentication

- User registration and login
- Cookie-based authentication
- Checking the current authentication status
- Protected routes for authenticated users
- Guest-only routes for authentication pages
- Logout functionality

### Checkout and Orders

- Shipping information form
- Order creation through the backend API
- Order history
- Order status display
- Server-side validation of order data

---

## Tech Stack

| Technology                                                  | Purpose                                             |
| ----------------------------------------------------------- | --------------------------------------------------- |
| [React 19](https://react.dev/)                              | Building the user interface                         |
| [Vite](https://vite.dev/)                                   | Development server and build tooling                |
| [React Router](https://reactrouter.com/)                    | Routing, loaders, actions, and navigation           |
| [TanStack Query](https://tanstack.com/query/latest)         | Server-state management, caching, and data fetching |
| [Redux Toolkit](https://redux-toolkit.js.org/)              | Client-state management                             |
| [React Redux](https://react-redux.js.org/)                  | Connecting Redux to React                           |
| [Axios](https://axios-http.com/)                            | HTTP requests to the backend API                    |
| [Tailwind CSS](https://tailwindcss.com/)                    | Planned foundation for future UI improvements       |
| [React Toastify](https://fkhadra.github.io/react-toastify/) | Toast notifications                                 |
| [React Icons](https://react-icons.github.io/react-icons/)   | Icon components                                     |
| [ESLint](https://eslint.org/)                               | Code linting                                        |

---

## Architecture and Design Decisions

One of the main goals of this project is to practice separating different types of application state and responsibilities.

### Server State — TanStack Query

TanStack Query is responsible for managing data that comes from the backend, including:

- Products and categories
- Product details and variants
- Cart-related product information
- Orders

It provides caching, query lifecycle management, and a consistent approach to server data synchronization.

### Client State — Redux Toolkit

Redux Toolkit manages application state that belongs to the frontend, such as:

- Shopping cart items
- User-related client state
- Application preferences

The shopping cart is persisted in the browser using `localStorage`.

### Routing and Data Loading — React Router

React Router handles application navigation and route-level data workflows.

Loaders and actions are used where appropriate to coordinate data loading and route interactions.

### API Communication — Axios

Axios provides a centralized HTTP client configured with the backend API URL and credential support.

Authentication relies on HTTP cookies rather than manually managing authentication tokens in frontend storage.

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (Node.js 22 or a compatible modern version is recommended)
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/dev9fe8891/varianta-storefront.git

cd varianta-storefront
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
VITE_API_URL=https://varianta.5goosh.ir/api
```

`VITE_API_URL` specifies the base URL of the backend API.

The URL above points to the currently deployed Varianta API. You can replace it with a local API URL if you are running the backend locally.

### 4. Start the development server

```bash
npm run dev
```

Vite will start the development server and display the local URL in your terminal.

---

## Available Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the development server         |
| `npm run build`   | Create a production build            |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint                           |

---

## UI and Design Status

The current version is primarily a functional implementation rather than a visually polished storefront.

At this stage:

- The application has no finalized design system.
- Most pages use basic HTML elements and minimal styling.
- Responsive design and visual refinement are not the current focus.
- The frontend is not publicly deployed.

Improving the user interface is one of the planned next steps. I would like to gradually introduce **Tailwind CSS** and turn the current functional implementation into a more polished, responsive, and accessible storefront.

### Want to Contribute to the UI?

If you enjoy frontend design, Tailwind CSS, or improving the user experience of React applications, I would be happy to collaborate!

Contributions focused on any of the following would be especially welcome:

- Improving page layouts and visual hierarchy
- Building a consistent design system
- Making the application responsive
- Improving product cards, forms, navigation, and shopping cart components
- Enhancing accessibility and usability

Feel free to open an issue or submit a pull request to discuss potential improvements.

---

## Project Goals

Beyond building an e-commerce application, this project is also an opportunity to explore and practice:

- Structuring a maintainable React application
- Separating server state from client state
- Managing asynchronous data and caching
- Handling authentication and protected routes
- Integrating a frontend with a separately developed REST API
- Managing real-world cart and checkout edge cases
- Writing reusable components and custom hooks
- Making thoughtful architectural decisions as the application evolves

The project is continuously evolving, and some implementation details may change as I learn and improve the application.

---

## Acknowledgements

This project has been developed as an independent learning and portfolio project.

I have also used **ChatGPT as a development assistant** during parts of the process, particularly for discussing architectural decisions, exploring alternative implementations, debugging, and reviewing code.

The goal has been to understand the underlying concepts and make informed implementation decisions rather than simply copy generated code.

---

## Feedback and Collaboration

This project is a work in progress, and feedback is always welcome.

Whether you have suggestions about React architecture, state management, API integration, code quality, or UI design, I would be glad to hear your thoughts.

If you are interested in collaborating on the visual design and Tailwind CSS implementation, feel free to get in touch or contribute directly through GitHub.

Thanks for taking a look at Varianta Storefront!
