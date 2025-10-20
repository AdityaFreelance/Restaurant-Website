# Savory - Modern Restaurant & Cafe Website Template

**Savory** is a complete, production-ready website template built with React, TypeScript, and Tailwind CSS. It's designed for restaurants, cafes, and eateries looking for a modern, clean, and user-friendly online presence. The template is easy to customize, fully responsive, and comes packed with features to delight your customers.

### ✨ [Live Demo Coming Soon]()

## Key Features

*   **Modern & Responsive Design:** Looks beautiful on all devices, from desktops to mobile phones.
*   **10+ Pre-built Pages:** Including Home, Menu, About, Contact, and more.
*   **Online Ordering System:** A fully functional shopping cart and order page.
*   **AI-Powered Chef's Special:** Uses Google Generative AI to suggest special dishes (optional feature).
*   **Easy Customization:** Easily change menu items, text, and images through simple data files.
*   **Built with Modern Tools:** Crafted with TypeScript for type safety and Tailwind CSS for rapid UI development.

## Tech Stack

*   **Framework:** React (Vite)
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS
*   **State Management:** React Context API for the shopping cart.

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

*   Node.js (v18 or higher recommended)
*   npm or yarn

### Installation

1.  **Clone the repository** or download the project files.
2.  **Navigate to the project directory:**
    ```bash
    cd savory-template
    ```
3.  **Install dependencies:**
    ```bash
    npm install
    ```

### Running the Application

1.  **Run the development server:**
    ```bash
    npm run dev
    ```
2.  Open your browser and visit `http://localhost:5173` (or the address shown in your terminal).

## Configuration & Customization

This template is designed for easy customization.

### 1. AI-Powered Chef's Special (Optional)

This feature uses the Google Generative AI API to create unique dish descriptions.

*   To enable it, you need a Google AI API key.
*   Create a new file named `.env` in the root of your project.
*   Add your API key to the `.env` file like this:
    ```
    API_KEY=your_google_api_key_here
    ```
*   If you don't provide an API key, the feature will be gracefully disabled, and a default text will be shown.

### 2. Customizing Content

*   **Menu, Specials, and more:** All restaurant-specific data (like menu items, prices, team members) can be easily edited in the `src/constants/data.ts` file.
*   **Icons:** Icons are managed in `src/constants/icons.tsx`.
*   **Text & Images:** Most other text and images can be changed directly within the component files in `src/pages` and `src/components`.

### 3. Styling

*   **Colors, Fonts, and Spacing:** To change the core visual theme (colors, fonts, etc.), modify the `tailwind.config.js` file.

## License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.
