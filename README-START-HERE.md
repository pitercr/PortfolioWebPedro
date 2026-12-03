# Pedro Carballal Redondo — Portfolio

This is a static portfolio website. It uses HTML, CSS, JavaScript and one JSON data file. No paid service, database, build step or framework is required.

## 1. Preview on your computer

For a quick preview, open `index.html` in a browser. Some browsers restrict loading JSON files from `file://`, so the gallery data may not load this way. For a complete local preview, use a simple local server (for example, VS Code Live Server). You do not need to install or learn a framework.

## 2. Main files

- `index.html`: home page and navigation.
- `projects/masters-project.html`: standalone page for the Master's Degree Project.
- `css/style.css`: all visual styling.
- `js/app.js`: interactions, filters, language switch, email copy and image viewer.
- `js/translations.js`: English and Spanish interface text.
- `data/portfolio.json`: profile, categories, projects and gallery items.
- `images/`: artwork and profile images will go here.
- `files/`: reserved for private/local files. Do not upload a CV containing your phone number unless you intentionally want it public.

## 3. Add artwork to the gallery

1. Put the image in a suitable folder under `images/`. Use short file names with lowercase letters and hyphens, for example `images/projects/masters-project/character-turnaround-01.webp`.
2. Open `data/portfolio.json`.
3. Find the `"works": []` line near the bottom.
4. Replace the empty array with entries following this example:

```json
{
  "id": "master-character-01",
  "title": {
    "en": "Character exploration",
    "es": "Exploración de personaje"
  },
  "categoryLabel": {
    "en": "Characters",
    "es": "Personajes"
  },
  "categories": ["characters"],
  "image": "images/projects/masters-project/character-turnaround-01.webp",
  "alt": {
    "en": "Character design sheet showing front and side views",
    "es": "Lámina de diseño de personaje con vistas frontal y lateral"
  },
  "projectId": "masters-project"
}
```

5. Add a comma between entries, but not after the last entry.
6. Save the JSON and upload the changed files. The gallery filters will use the category IDs listed in `categories`.

Category IDs:
- `characters`
- `environments`
- `creatures`
- `props-vehicles`
- `fan-art-illustration`

A work can have more than one category. For example: `"categories": ["characters", "creatures"]`.

## 4. Add artwork to the project page

The project page is currently a clean placeholder. Once the final selection of images is ready, we will add the image sequence to `projects/masters-project.html`. Keep the original artwork files in `images/projects/masters-project/`, with file names beginning with a two-digit order, such as `01-project-overview.webp`, `02-character-design.webp`, `03-creature-design.webp`.

Do not feel obliged to fill every category. A smaller selection of strong work is better than padding the portfolio with weaker images.

## 5. Add another project later

When you have another complete project, create a new standalone HTML file inside `projects/`, for example `projects/new-project.html`. This keeps each project page independent and helps link previews work reliably. Add its title and description to `data/portfolio.json`, and add its link to the Projects dropdown in `index.html`. I can prepare those changes for you when you have the next project; you do not need to write code yourself.

## 6. Personal information

The public site currently shows only the email address and professional/social links supplied for the portfolio. It does not publish your phone number, CV PDF, home address or date of birth. Keep private CV versions out of the public website repository.

## 7. Publish for free with GitHub + Cloudflare Pages

1. Create a GitHub account if you do not already have one.
2. Create a new repository, for example `pedro-portfolio`. Set it to **Public** if using the straightforward free Cloudflare Pages + GitHub workflow.
3. Upload the contents of this folder to the repository's root. The `index.html` file must be at the top level, not inside another nested folder.
4. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
5. Connect GitHub and choose the `pedro-portfolio` repository.
6. For a plain HTML/CSS/JS site, choose no framework / static HTML. Leave the build command empty. Set the build output directory to `.` (the repository root) if the setup asks for it.
7. Deploy. Cloudflare will provide a `*.pages.dev` address.
8. Later, when you update the repository, Cloudflare will automatically publish the new version.

The exact wording of Cloudflare's screens can change. Do not pay for a domain or plan to publish this static site.

## 8. Important before public launch

- Replace the artwork placeholders with your own selected work.
- Check every image and spelling in both languages.
- Confirm all external links.
- Test the mobile layout.
- Do not upload personal documents or images you do not want public.
- This starter does not include an admin/CMS panel yet. First we should confirm the website structure and the image workflow. A CMS can be evaluated afterwards, but it requires extra setup and should not be promised as a one-click editor.
