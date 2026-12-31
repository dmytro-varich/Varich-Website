
#!/usr/bin/env bash

set -euo pipefail

# ==========================================
# React Personal Website - Project Setup
# ==========================================

PROJECT_NAME="${1:-personal-website}"

echo ""
echo "======================================"
echo " React Personal Website Setup"
echo "======================================"
echo ""

# 1. Check requirements
if ! command -v node >/dev/null 2>&1; then
    echo "ERROR: Node.js is not installed."
    exit 1
fi

if ! command -v npm >/dev/null 2>&1; then
    echo "ERROR: npm is not installed."
    exit 1
fi

NODE_VERSION=$(node -p "process.versions.node")

node -e '
const [major, minor] = process.versions.node.split(".").map(Number);
const supported =
    (major === 20 && minor >= 19) ||
    (major === 22 && minor >= 12) ||
    major > 22;

if (!supported) {
    console.error("ERROR: Use Node.js 20.19+ or 22.12+.");
    process.exit(1);
}
'

echo "Node.js: $NODE_VERSION"
echo "npm: $(npm --version)"

# 2. Check directory
if [ -e "$PROJECT_NAME" ]; then
    echo "ERROR: Directory '$PROJECT_NAME' already exists."
    exit 1
fi

# 3. Create Vite React project
echo ""
echo "[1/7] Creating React + Vite project..."

npm create vite@latest "$PROJECT_NAME" -- --template react

cd "$PROJECT_NAME"

# 4. Install dependencies
echo ""
echo "[2/7] Installing dependencies..."

npm install

echo ""
echo "[3/7] Installing additional libraries..."

npm install react-router lucide-react

npm install -D tailwindcss @tailwindcss/vite

# 5. Configure Vite + Tailwind
echo ""
echo "[4/7] Configuring Vite and Tailwind..."

cat > vite.config.js <<'EOF'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
EOF

# 6. Create project structure
echo ""
echo "[5/7] Creating project structure..."

mkdir -p src/assets/images
mkdir -p src/assets/fonts
mkdir -p src/components/common
mkdir -p src/components/ui
mkdir -p src/layouts
mkdir -p src/pages/Home
mkdir -p src/pages/About
mkdir -p src/pages/Projects
mkdir -p src/pages/Contact
mkdir -p src/data
mkdir -p src/hooks
mkdir -p src/services
mkdir -p src/styles

# Remove Vite demo files
rm -f src/App.css
rm -f src/assets/react.svg
rm -f public/vite.svg

# 7. Create application files
echo ""
echo "[6/7] Creating application files..."

# Main entry point
cat > src/main.jsx <<'EOF'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App'
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
EOF

# App and routes
cat > src/App.jsx <<'EOF'
import { Routes, Route } from 'react-router'
import MainLayout from './layouts/MainLayout'

import Home from './pages/Home/Home'
import About from './pages/About/About'
import Projects from './pages/Projects/Projects'
import Contact from './pages/Contact/Contact'

function NotFound() {
  return (
    <main className="container mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-4 text-gray-500">Page not found.</p>
    </main>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
EOF

# Main layout
cat > src/layouts/MainLayout.jsx <<'EOF'
import { Outlet } from 'react-router'
import Header from '../components/common/Header'
import Footer from '../components/common/Footer'

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}
EOF

# Header
cat > src/components/common/Header.jsx <<'EOF'
import { NavLink } from 'react-router'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  return (
    <header className="border-b border-gray-200">
      <nav className="container mx-auto px-6 py-5 flex items-center justify-between">
        <NavLink to="/" className="font-bold text-xl">
          My Website
        </NavLink>

        <div className="flex gap-6">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                isActive
                  ? 'text-black font-semibold'
                  : 'text-gray-500 hover:text-black'
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  )
}
EOF

# Footer
cat > src/components/common/Footer.jsx <<'EOF'
export default function Footer() {
  return (
    <footer className="border-t border-gray-200">
      <div className="container mx-auto px-6 py-6 text-sm text-gray-500">
        © {new Date().getFullYear()} My Website
      </div>
    </footer>
  )
}
EOF

# Home
cat > src/pages/Home/Home.jsx <<'EOF'
export default function Home() {
  return (
    <section className="container mx-auto px-6 py-24">
      <p className="text-gray-500 mb-4">Welcome to my website</p>

      <h1 className="text-5xl font-bold tracking-tight">
        Hello, I'm [Your Name].
      </h1>

      <p className="mt-6 text-lg text-gray-500 max-w-xl">
        This is my personal website. More content coming soon.
      </p>
    </section>
  )
}
EOF

# About
cat > src/pages/About/About.jsx <<'EOF'
export default function About() {
  return (
    <section className="container mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold">About Me</h1>
      <p className="mt-6 text-gray-500">
        Information about me will be added here.
      </p>
    </section>
  )
}
EOF

# Projects
cat > src/pages/Projects/Projects.jsx <<'EOF'
import projects from '../../data/projects'

export default function Projects() {
  return (
    <section className="container mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold">Projects</h1>

      <div className="grid gap-6 mt-10 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.id}
            className="border border-gray-200 rounded-xl p-6"
          >
            <h2 className="text-xl font-semibold">{project.title}</h2>
            <p className="mt-3 text-gray-500">{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
EOF

# Contact
cat > src/pages/Contact/Contact.jsx <<'EOF'
export default function Contact() {
  return (
    <section className="container mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold">Contact</h1>
      <p className="mt-6 text-gray-500">
        Contact information will be added here.
      </p>
    </section>
  )
}
EOF

# Data
cat > src/data/projects.js <<'EOF'
const projects = [
  {
    id: 1,
    title: 'Project One',
    description: 'Description of the first project.',
  },
  {
    id: 2,
    title: 'Project Two',
    description: 'Description of the second project.',
  },
]

export default projects
EOF

# Global CSS
cat > src/styles/global.css <<'EOF'
@import "tailwindcss";

:root {
  font-family: Inter, system-ui, sans-serif;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  color: #171717;
  background: #ffffff;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
}
EOF

# README
cat > README.md <<EOF
# $PROJECT_NAME

Personal website built with React, JavaScript and Vite.

## Technologies

- React
- JavaScript
- Vite
- Tailwind CSS
- React Router
- Lucide React
- ESLint

## Installation

\`\`\`bash
npm install
npm run dev
\`\`\`

## Production build

\`\`\`bash
npm run build
npm run preview
\`\`\`

## Project structure

- components/ - reusable UI components
- layouts/ - shared page layouts
- pages/ - website pages
- data/ - static project data
- hooks/ - custom React hooks
- services/ - external services and API
- assets/ - images and fonts
- styles/ - global styles
EOF

# Update index.html title
sed -i 's/<title>.*<\/title>/<title>Personal Website<\/title>/' index.html

echo ""
echo "[7/7] Verifying production build..."

npm run build

echo ""
echo "======================================"
echo " PROJECT CREATED SUCCESSFULLY!"
echo "======================================"
echo ""
echo "Project: $PROJECT_NAME"
echo ""
echo "Next commands:"
echo "  cd $PROJECT_NAME"
echo "  npm run dev"
echo ""
echo "======================================"
