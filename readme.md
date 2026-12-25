# Saikat Sarkar — Personal Portfolio

A responsive, dynamic personal portfolio website with a dedicated admin dashboard, powered by **Supabase**. The platform showcases my technical skills, projects, hardware builds, experience, and blog articles through a clean and interactive interface.

🌐 **Live Website:** [https://saikatsarkar.com](https://saikatsarkar.com)

---

## 🚀 Features

### 🌐 Public Portfolio

- **Interactive Hero Section:** Dynamic typewriter animation highlighting core technical interests and specialties.
- **About Page:** Dynamic biography, experience, internships, goals, and technical proficiency sections.
- **Project Showcase:** Responsive project grid with category tags, detailed project descriptions, and interactive modals.
- **Live Project Progress:** Displays ongoing hardware and software projects with animated completion percentages.
- **Blog Engine:** Dynamic blog listing with category tags and Markdown-supported articles.
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.
- **Light and Dark Mode:** Theme switching with preferences persisted through `localStorage`.
- **Contact Page:** Dedicated page for professional enquiries.

### ⚡ Admin Dashboard

Accessible through `/admin/`.

- **Secure Authentication:** Supabase Authentication with protected dashboard access.
- **About Cards Manager:** Create, edit, and delete dynamic content sections.
- **Skill Manager:** Manage technical skills and proficiency levels:
  - Beginner
  - Intermediate
  - Advanced
  - Expert
- **Project Progress Controller:** Update project completion percentages and active project status.
- **Media Library:** Upload and manage media through Supabase Storage.
- **Image Conversion:** Convert supported images to WebP format.
- **Database Backup and Restore:** Export project and blog data as JSON for backup and recovery.
- **Custom Dialogues:** Designed edit and delete modals instead of default browser popups.

---

## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript (Vanilla ES6+) |
| UI Icons | Font Awesome 6 |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| Database Security | Row Level Security (RLS) |
| File Storage | Supabase Storage |
| Markdown Rendering | Marked.js |
| Hosting | GitHub Pages |
| Domain | saikatsarkar.com |

---

## 📁 Project Structure

```text
my-portfolio/
│
├── index.html
├── about/
│   └── index.html
├── projects/
│   └── index.html
├── blog/
│   └── index.html
├── contact/
│   └── index.html
│
├── css/
│   ├── style.css
│   └── responsive.css
│
├── js/
│   └── main.js
│
├── assets/
│   └── ...
│
├── admin/
│   ├── index.html
│   ├── dashboard.html
│   ├── css/
│   │   └── admin.css
│   └── js/
│       ├── app.js
│       ├── auth.js
│       └── supabase.js
│
├── sitemap.xml
├── robots.txt
├── 404.html
├── CNAME
├── .nojekyll
└── README.md
```

---

## 🔗 Website Pages

| Page | URL |
|---|---|
| Home | [saikatsarkar.com](https://saikatsarkar.com/) |
| About | [saikatsarkar.com/about/](https://saikatsarkar.com/about/) |
| Projects | [saikatsarkar.com/projects/](https://saikatsarkar.com/projects/) |
| Blog | [saikatsarkar.com/blog/](https://saikatsarkar.com/blog/) |
| Contact | [saikatsarkar.com/contact/](https://saikatsarkar.com/contact/) |
| Admin | [saikatsarkar.com/admin/](https://saikatsarkar.com/admin/) |

---

## 🔐 Backend and Security

The website uses Supabase for dynamic content management.

- PostgreSQL stores portfolio content, projects, skills, and blog data.
- Supabase Authentication manages administrator login sessions.
- Row Level Security (RLS) policies help protect database operations.
- Supabase Storage manages uploaded media assets.

**Security note:** Never expose Supabase service-role keys or other privileged credentials in public frontend code. Use the public anon/publishable key with appropriately configured RLS policies.

---

## 📈 SEO and Deployment

The portfolio is hosted using GitHub Pages and connected to a custom domain.

SEO-related configuration includes:

- Custom domain with HTTPS.
- Clean, search-friendly URLs.
- Page-specific metadata.
- XML sitemap.
- `robots.txt`.
- Custom 404 page.
- Google Search Console verification and indexing monitoring.

---

## 📬 Contact

**Saikat Sarkar**

- Website: [https://saikatsarkar.com](https://saikatsarkar.com)
- Email: [hello@saikatsarkar.com](mailto:hello@saikatsarkar.com)
- GitHub: [https://github.com/Saikat1853](https://github.com/Saikat1853)

---

*Designed and developed by Saikat Sarkar.*
