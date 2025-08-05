# Dynamic Portfolio Generator ✨

> **Portfolio Project** - A comprehensive portfolio generator application showcasing full-stack development skills with React, TypeScript, and Firebase.

**🌐 Live Demo:** [https://portfolio-generator-anant.netlify.app](https://portfolio-generator-anant.netlify.app)  
**🔗 Backend Repository:** [https://github.com/anantspatane/portfolio_generator_backend](https://github.com/anantspatane/portfolio_generator_backend)

This project is a dynamic portfolio generator that allows users to create and manage their online portfolios. It provides a range of templates and customization options, enabling users to showcase their skills, projects, and experience in a visually appealing and professional manner. The application uses React for the frontend, Firebase for authentication, and a backend API (Node.js) for data management.

*Note: This application uses dummy data for demonstration purposes and works in conjunction with the Portfolio Management Backend API.*

## 📱 Application Preview

![Portfolio Generator Dashboard](./dashboard-preview.png)
*Add a screenshot of your portfolio generator dashboard here*

## 🔗 Related Projects

This frontend application works with the **Portfolio Management Backend** to form a complete full-stack portfolio generation solution.

- **Frontend:** This React TypeScript application with multiple portfolio templates
- **Backend:** Node.js/Express API with Firebase and Cloudinary integration

## 🚀 Key Features

- **User Authentication:** Secure user authentication using Firebase, allowing users to create accounts, sign in, and manage their profiles. 🔐
- **Template Selection:** A variety of pre-designed portfolio templates to choose from, catering to different styles and preferences. 🎨
- **Portfolio Customization:** A user-friendly form for customizing portfolio content, including personal information, skills, projects, testimonials, and contact details. ✍️
- **Real-time Editing:** Edit your portfolio in real-time with a dedicated editor, allowing for immediate previews of changes. ✏️
- **Image Upload:** Easy image uploading for profile pictures, project showcases, and other visual elements. 🖼️
- **Dynamic Routing:** Client-side routing using React Router, providing a seamless navigation experience. 🗺️
- **Data Persistence:** Portfolio data is stored and retrieved from a backend API, ensuring data persistence and availability. 💾
- **Rating System:** Users can rate portfolios, providing valuable feedback and insights. ⭐
- **Responsive Design:** The application is designed to be responsive and accessible on various devices, ensuring a consistent user experience. 📱💻
- **Loading Indicators:** Display loading spinners during data fetching and saving operations to improve user experience. ⏳

## 🛠️ Tech Stack

- **Frontend:**
    - React: JavaScript library for building user interfaces.
    - React Router DOM: For routing and navigation.
    - Vite: A fast build tool and development server.
    - TypeScript: A superset of JavaScript that adds static typing.
    - Tailwind CSS: A utility-first CSS framework.
    - lucide-react: A library of beautiful SVG icons for React.
    - date-fns: A modern JavaScript date utility library.
- **Backend:**
    - Node.js (Portfolio Management Backend API)
- **Database:**
    - Firebase Firestore (via backend API)
- **Authentication:**
    - Firebase Authentication: For user authentication and management.
- **Build Tools:**
    - Vite: A fast build tool and development server.
    - npm: Node.js package manager.
- **Other:**
    - ESLint: A JavaScript linting tool.
    - PostCSS: A tool for transforming CSS with JavaScript.
    - autoprefixer: A PostCSS plugin to parse CSS and add vendor prefixes.

## 📦 Getting Started

### Prerequisites

- Node.js (>=16)
- npm or yarn
- Firebase project configured with Authentication enabled
- Environment variables set up for Firebase configuration (API key, auth domain, etc.)

### Installation

1.  Clone the repository:

    ```bash
    git clone https://github.com/anantspatane/portfolio_generator_frontend.git
    cd portfolio_generator_frontend
    ```

2.  Install dependencies:

    ```bash
    npm install # or yarn install
    ```

3.  Configure Firebase:

    - Create a `.env` file in the root directory.
    - Add your Firebase configuration variables, prefixed with `VITE_FIREBASE_`:

    ```
    VITE_FIREBASE_API_KEY=your_api_key
    VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
    VITE_FIREBASE_PROJECT_ID=your_project_id
    VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
    VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
    VITE_FIREBASE_APP_ID=your_app_id
    VITE_API_URL=http://localhost:5000 # or your backend API URL
    ```

### Running Locally

1.  Start the development server:

    ```bash
    npm run dev # or yarn dev
    ```

2.  Open your browser and navigate to `http://localhost:3000`.

## 💻 Project Structure

```
dynamic-portfolio-generator/
├── .eslintrc.cjs           # ESLint configuration
├── .gitignore              # Specifies intentionally untracked files that Git should ignore
├── index.html              # Main HTML file
├── package.json            # Project metadata and dependencies
├── postcss.config.js       # PostCSS configuration
├── src/                    # Source code directory
│   ├── App.css             # Styles for the main App component
│   ├── App.tsx             # Main application component
│   ├── assets/             # Static assets (images, fonts, etc.)
│   ├── components/         # React components
│   │   ├── Auth.tsx        # Authentication component
│   │   ├── ImageUpload.tsx # Image upload component
│   │   ├── LoadingSpinner.tsx # Loading spinner component
│   │   ├── MyProfile.tsx   # My Profile component
│   │   ├── Navbar.tsx      # Navigation bar component
│   │   ├── PortfolioEditor.tsx # Portfolio editor component
│   │   ├── PortfolioForm.tsx # Portfolio form component
│   │   ├── PortfolioPage.tsx # Portfolio page component
│   │   ├── ProfessionalsList.tsx # List of professionals component
│   │   ├── RatingModal.tsx   # Rating modal component
│   │   ├── TemplateSelection.tsx # Template selection component
│   │   ├── Toast.tsx       # Toast notification component
│   │   └── templates/      # Portfolio templates
│   │       ├── CreativeTemplate.tsx # Creative portfolio template
│   │       └── ModernTemplate.tsx   # Modern portfolio template
│   ├── firebase.ts         # Firebase initialization
│   ├── index.css           # Main CSS file
│   ├── main.tsx            # Entry point for the React application
│   ├── services/           # API services
│   │   ├── portfolioApi.ts # Portfolio API service
│   │   └── ratingsApi.ts   # Ratings API service
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts        # Type definitions for various data structures
│   └── vite-env.d.ts       # TypeScript environment declarations for Vite
├── tailwind.config.js      # Tailwind CSS configuration
├── tsconfig.json           # Base TypeScript configuration
├── tsconfig.node.json      # TypeScript configuration for Node.js
├── tsconfig.app.json       # TypeScript configuration for the React application
├── vite.config.ts          # Vite configuration
└── README.md               # Project documentation
```

## ✨ Available Templates

- **Modern Template:** Clean, minimalist design perfect for professionals
- **Creative Template:** Bold, artistic design ideal for creative professionals
- *More templates coming soon!*

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1.  Fork the repository.
2.  Create a new branch for your feature or bug fix.
3.  Make your changes and commit them with descriptive messages.
4.  Push your changes to your fork.
5.  Submit a pull request.

## 📝 License

This project is licensed under the [MIT License](LICENSE).

## 📬 Contact

If you have any questions or suggestions, feel free to contact me at [anantpatane.github@gmail.com](mailto:anantpatane.github@gmail.com)

---

*This is a portfolio project created to demonstrate full-stack development skills using React, TypeScript, Firebase, and modern web development practices. It works in conjunction with the Portfolio Management Backend to provide a complete portfolio generation solution.*
