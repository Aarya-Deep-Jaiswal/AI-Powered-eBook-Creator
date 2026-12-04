<div align="center">

<!-- 👉 Add your landing page screenshot at: docs/screenshots/landing.png -->
<img src="docs/screenshots/landing.png" alt="AI eBook Creator – Landing Page" width="100%" />

# 📚 AI-Powered eBook Creator

### Plan, write, and export complete eBooks with the help of Google Gemini AI.

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-Visit_App-6366f1?style=for-the-badge)](https://ai-powered-ebook-creator.vercel.app/)

![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-000000?style=flat-square&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React_19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_7-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4.1-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Gemini](https://img.shields.io/badge/Google_Gemini-8E75B2?style=flat-square&logo=googlegemini&logoColor=white)
![Vercel](https://img.shields.io/badge/Frontend_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

[Live Demo](https://ai-powered-ebook-creator.vercel.app/) · [Features](#-features) · [Tech Stack](#-tech-stack) · [Getting Started](#-getting-started) · [API](#-api-overview)

</div>

---

## 🌟 Overview

**AI eBook Creator** is a full-stack MERN application that takes you from a blank page to a finished, downloadable eBook. Describe your idea, let **Google Gemini** generate the outline and chapter content, refine it in a Markdown editor, reorder chapters with drag & drop, and export to **PDF** or **Word (DOCX)**, all in one place.

> 🔗 **Try it live:** https://ai-powered-ebook-creator.vercel.app/

---

## ✨ Features

| | Feature | Description |
|---|---|---|
| 🔐 | **User Authentication** | Secure signup & login with JWT and hashed passwords |
| 🧠 | **AI Outline Generator** | Generate a complete outline with chapter titles and descriptions |
| ✍️ | **AI Chapter Writer** | Produce full chapter content with Google Gemini |
| 📝 | **Markdown Editor** | Clean, modern editor for writing and formatting content |
| 👀 | **Real-Time Preview** | Switch between edit and preview modes instantly |
| 🔀 | **Drag & Drop Chapters** | Reorder chapters for a flexible book structure |
| 🖼️ | **Book Details Management** | Update title, subtitle, author name, and upload a custom cover image |
| 📤 | **Export Options** | Download your eBook as **PDF** or **DOCX** |
| 📊 | **Dashboard** | View, edit, and delete eBooks in a professional grid layout |
| 📱 | **Responsive UI** | Mobile-friendly design built with Tailwind CSS |

---

## 📸 Screenshots

<div align="center">

### Landing Page
<img src="docs/screenshots/landing.png" alt="Landing Page" width="90%" />

### Dashboard
<img src="frontend/eBookCreator/src/assets/hero-img.png" alt="Dashboard" width="90%" />

### eBook Editor
<img src="docs/screenshots/editor.png" alt="eBook Editor" width="90%" />

### Create eBook Modal &nbsp;|&nbsp; View eBook
<img src="docs/screenshots/create-modal.png" alt="Create eBook Modal" width="45%" />
<img src="docs/screenshots/view-book.png" alt="View eBook" width="45%" />

</div>

---

## 🛠️ Tech Stack

**Frontend** (`frontend/eBookCreator`)
- React 19 + Vite 7
- Tailwind CSS 4.1
- React Router 7
- `@dnd-kit` for drag & drop chapter ordering
- `@uiw/react-md-editor` for Markdown editing with preview
- Axios, React Hot Toast, Lucide React

**Backend** (`backend`)
- Node.js + Express 5
- MongoDB + Mongoose
- JWT + bcrypt for authentication
- Multer for cover image uploads
- `@google/genai` (Gemini 2.5 Flash-Lite) for outline & chapter generation
- `pdfkit`, `docx` and `markdown-it` for PDF / DOCX export

---

## 🧭 How It Works

```mermaid
flowchart LR
    A[Sign up / Log in] --> B[Create eBook]
    B --> C[AI generates outline]
    C --> D[AI writes chapters]
    D --> E[Edit in Markdown editor]
    E --> F[Reorder chapters]
    F --> G[Add cover & details]
    G --> H[Export PDF / DOCX]
```

---

## 📁 Project Structure

```
AI-Powered-eBook-Creator/
├── backend/
│   ├── config/            # MongoDB connection
│   ├── controllers/       # auth, book, AI, export logic
│   ├── middlewares/       # JWT auth, cover upload (multer)
│   ├── models/            # User & Book schemas
│   ├── routes/            # auth, books, ai, export routes
│   └── server.js
└── frontend/eBookCreator/
    ├── public/
    └── src/
        ├── components/    # landing, editor, modals, cards, layout, ui, view
        ├── context/       # AuthContext
        ├── pages/         # Landing, Login, SignUp, Dashboard, Editor, ViewBook, Profile
        ├── utils/         # apiPaths, axiosInstance, helpers
        └── App.jsx
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- A MongoDB database (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- A [Google Gemini API key](https://aistudio.google.com/app/apikey)

### 1. Clone the repository
```bash
git clone https://github.com/Aarya-Deep-Jaiswal/AI-Powered-eBook-Creator.git
cd AI-Powered-eBook-Creator
```

### 2. Set up the backend
```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
CLIENT_URL=http://localhost:5173
```

Start the server:
```bash
npm run dev
```

### 3. Set up the frontend
```bash
cd ../frontend/eBookCreator
npm install
```

Create a `.env` file in `frontend/eBookCreator/`:
```env
VITE_API_URL=http://localhost:5000
```

Run the app:
```bash
npm run dev
```

Open **http://localhost:5173** 🎉

---

## 🔌 API Overview

All routes except register/login require an `Authorization: Bearer <token>` header.

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Create a new account |
| `POST` | `/api/auth/login` | Log in and receive a JWT |
| `GET` | `/api/auth/profile` | Get the current user's profile |
| `PUT` | `/api/auth/profile` | Update user details |
| `POST` | `/api/books` | Create an eBook |
| `GET` | `/api/books` | Get all of the user's eBooks |
| `GET` | `/api/books/:id` | Get a single eBook |
| `PUT` | `/api/books/:id` | Update an eBook |
| `DELETE` | `/api/books/:id` | Delete an eBook |
| `PUT` | `/api/books/cover/:id` | Upload / update the cover image |
| `POST` | `/api/ai/generate-outline` | Generate an eBook outline with AI |
| `POST` | `/api/ai/generate-chapter-content` | Generate chapter content with AI |
| `GET` | `/api/export/:id/pdf` | Export an eBook as PDF |
| `GET` | `/api/export/:id/doc` | Export an eBook as DOCX |

---

## 🖥️ App Routes

| Route | Page |
|---|---|
| `/` | Landing page |
| `/login`, `/signup` | Authentication |
| `/dashboard` | Your eBooks |
| `/editor/:bookId` | Chapter editor & book details |
| `/view-book/:bookId` | Read-only book view |
| `/profile` | Profile settings |

---

## 🙏 Acknowledgements

Built while following the **Full-Stack AI eBook Creator (MERN + Gemini)** tutorial on YouTube. Thanks to the creator for the excellent walkthrough: [Watch the tutorial](https://www.youtube.com/watch?v=BPREcQoPo3g).

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m "Add amazing feature"`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

<div align="center">

**If you found this project useful, please consider giving it a ⭐**

Made with ❤️ by [Aarya Deep Jaiswal](https://github.com/Aarya-Deep-Jaiswal)

</div>
