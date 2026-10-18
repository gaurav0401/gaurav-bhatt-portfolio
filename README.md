# Gaurav Bhatt — Data Analyst & BI Developer Portfolio

An interactive, high-performance portfolio website tailored for **Gaurav Bhatt** (Data Analyst, Business Intelligence Developer, and AI Systems Engineer).

---

## 🌟 Key Features

1. **Interactive Live BI Dashboard Showcase (Signature Demo)**
   - Fully interactive in-browser simulation of the **3-page Power BI suite** (Executive Overview, Customer Analytics, Product Analytics).
   - Dynamic filters for **Period** and **Region** that update live KPIs and Chart.js visualizations.
   - Showcases DAX formulas, Star Schema dimensional modeling, and Medallion Architecture principles.

2. **Full Resume & Experience Integration**
   - **AI Intern** at Radial International Mining Services Pvt. Ltd. (Jul 2026 – Present).
   - **M.Sc. Computer Science** (8.58 CGPA) & **B.Sc. (Hons) Computer Science** (8.27 CGPA) from Doon University.
   - **UGC NET Qualified** & **Oracle Cloud Infrastructure (OCI) 2024 Data Foundations Associate**.

3. **Featured Projects Deep Dive**
   - **SQL-Driven Sales Data Warehouse & BI Analytics Solution**: Medallion Architecture (Bronze, Silver, Gold), Star Schema, T-SQL ETL pipelines, DAX measures.
   - **Multi-Task Facial Attribute Recognition System**: EfficientNetB3 + CBAM attention mechanism, multi-objective loss, Grad-CAM explainability, Flask API.

4. **Modern UI / UX**
   - **Dark / Light Mode Toggle** with smooth transitions and persistent storage.
   - Typing hero headline animation.
   - Glassmorphic cards with responsive CSS grid & flexbox layouts.
   - One-click copy for email and phone numbers with toast feedback.
   - Interactive T-SQL and DAX code tabs.

---

## 📁 File Structure

```
gaurav-bhatt-portfolio/
│
├── index.html        # Main semantic HTML5 structure & content
├── styles.css        # Modern responsive design, CSS variables, dark/light themes
├── script.js         # Chart.js BI engine, typing animation, theme toggle, interactive tabs
└── README.md         # Documentation & deployment instructions
```

---

## 🚀 How to Run Locally

### Option 1: Direct File Open
Simply double-click `index.html` in your file explorer to open it directly in any modern web browser (Chrome, Edge, Firefox, Brave, Safari).

### Option 2: Using Python Simple Server (Recommended)
Open a terminal in this directory and run:
```bash
python -m http.server 8000
```
Then visit: `http://localhost:8000`

### Option 3: Using Node.js / npx
```bash
npx serve
```

---

## 🌐 Free 1-Click Hosting Options

### 1. GitHub Pages (Free, Professional URL)
1. Create a new GitHub repository named `portfolio` or `gaurav-bhatt`.
2. Push all files from this directory to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```
3. Go to **Settings** &rarr; **Pages** &rarr; select `main` branch &rarr; Click **Save**.
4. Your site will be live at `https://<your-username>.github.io/portfolio/`!

### 2. Vercel or Netlify (Drag & Drop)
- Go to [Netlify Drop](https://app.netlify.com/drop) or [Vercel](https://vercel.com).
- Drag and drop the `gaurav-bhatt-portfolio` folder.
- Your site is live in under 30 seconds with a free SSL certificate.

---

## 🛠️ Personalization & Updates

- **Add your PDF Resume**: Place your resume PDF in this directory named `Gaurav_Bhatt_Resume.pdf`, and update the resume button link in `index.html` to `href="Gaurav_Bhatt_Resume.pdf" download`.
- **Add your GitHub Profile**: Replace `#` in the footer GitHub icon with your actual GitHub profile link.
- **Update Contact Info**: The email (`gauravbhatt0401@gmail.com`), phone (`+91-7017501776`), and LinkedIn (`linkedin.com/in/gaurav-bhatt21`) are configured and active.
