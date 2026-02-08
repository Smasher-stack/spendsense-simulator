# Spendsense Simulator

A modern, high-performance financial simulation application built with React, Vite, and TypeScript. This project leverages the power of Shadcn UI for a sleek and accessible component library, Supabase for backend services, and Recharts for data visualization.

## 🚀 Technologies Used

This project is built using the following technologies:

- **Frontend Framework:** [React](https://react.dev/) (v18)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [Shadcn UI](https://ui.shadcn.com/) (based on [Radix UI](https://www.radix-ui.com/))
- **State Management:** [Zustand](https://docs.pmnd.rs/zustand/getting-started/introduction)
- **Routing:** [React Router](https://reactrouter.com/)
- **Data Fetching:** [TanStack Query](https://tanstack.com/query/latest)
- **Form Management:** [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Charts:** [Recharts](https://recharts.org/)
- **Backend:** [Supabase](https://supabase.com/)
- **Icons:** [Lucide React](https://lucide.dev/)

## 🛠️ Installation & Setup

Follow these steps to get the project running locally:

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd spendsense-simulator
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    # or
    bun install
    ```

3.  **Environment Setup:**
    Ensure you have a `.env` file in the root directory with the necessary environment variables (e.g., Supabase credentials).

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

5.  **Build for production:**
    ```bash
    npm run build
    ```

## 📂 Project Structure

```
src/
├── components/   # Reusable UI components
├── pages/        # Application pages
├── hooks/        # Custom React hooks
├── lib/          # Utility functions and libraries
├── store/        # State management (Zustand)
├── types/        # TypeScript type definitions
├── integrations/ # External service integrations (e.g., Supabase)
└── App.tsx       # Main application component
```

## ✨ Features

- **Interactive Dashboard:** Visualizations of financial data using Recharts.
- **Responsive Design:** Fully responsive layout optimized for all devices.
- **Authentication:** Secure user authentication powered by Supabase.
- **Data Management:** Efficient data fetching and caching with TanStack Query.
- **Modern UI:** accessible and customizable components via Shadcn UI.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
