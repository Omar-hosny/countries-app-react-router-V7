# React Router v7 Countries Explorer

A modern, production-ready web application for exploring countries data, built with **React Router v7**, **React 19**, and **Tailwind CSS v4**.

![Project Banner](/home-image.jpg)

## 🚀 Features

- **Real-time Data**: Fetches up-to-date country information from the [REST Countries API](https://restcountries.com/).
- **Search & Filter**: Easily find countries by name or filter them by region (Asia, Europe, Africa, Oceania, Americas).
- **Responsive Design**: Fully responsive layout that works seamlessly on desktop, tablet, and mobile devices.
- **Modern UI**: Built with a clean and modern interface using Tailwind CSS and Radix UI components.
- **Server-Side Rendering (SSR)**: Optimized for performance and SEO with React Router's SSR capabilities.

## �️ Tech Stack

- **Framework**: [React Router v7](https://reactrouter.com/)
- **Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) & [Lucide React](https://lucide.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: TypeScript

## 📦 Getting Started

Follow these steps to get the project running on your local machine.

### Prerequisites

- Node.js (v18 or higher recommended)
- npm (comes with Node.js)

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/yourusername/react-router-v7-countries.git
    cd react-router-v7-countries
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

### Development

Start the development server with Hot Module Replacement (HMR):

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173` to view the application.

### Building for Production

Create a production-ready build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run start
```

## 📂 Project Structure

```
├── app/
│   ├── components/    # Reusable UI components
│   ├── routes/        # Application routes (pages)
│   ├── root.tsx       # Root layout and context
│   └── routes.ts      # Route definitions
├── public/            # Static assets
├── package.json       # Dependencies and scripts
└── vite.config.ts     # Vite configuration
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.
