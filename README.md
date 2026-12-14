# Alasdair Mwase — Creative Portfolio

A responsive, five-page personal portfolio starter built with plain HTML, CSS and JavaScript. It is designed for GitHub Pages and does not require a paid domain, PHP, Ruby, Python or a build process.

## Files

- `index.html` — Home page
- `about.html` — Biography, experience snapshot and skills
- `work.html` — Filterable portfolio gallery with clearly marked placeholders
- `services.html` — Services overview
- `contact.html` — Contact details and email-app contact form
- `style.css` — Shared visual design, responsive layout and animations
- `script.js` — Navigation, reveal animations, gallery filtering and contact-form behaviour
- `assets/` — Add your photos, project images, logos and other media here

## Before publishing

1. Replace the graphic placeholder panels on `work.html` with real project images and accurate project descriptions. They are design placeholders, not claims about completed client projects.
2. Replace the portrait placeholder on `about.html` with your own photograph.
3. Review your biography, experience dates, skills and service descriptions for accuracy.
4. Confirm the email, phone/WhatsApp and LinkedIn links in `contact.html` are the ones you want to publish.
5. Add project images to `assets/` and reference them with relative paths such as `<img src="assets/project-one.jpg" alt="Description of the project">`.

## Run it locally

Open `index.html` in a browser. For a local development server, open the folder in Visual Studio Code and use the Live Server extension, or run `python -m http.server 8000` from the project folder and visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Sign in to GitHub and create a new **public** repository. For a personal site, name it exactly `YOUR-USERNAME.github.io` (replace `YOUR-USERNAME` with your GitHub username). You can also use another repository name, such as `creative-portfolio`.
2. Upload all files and folders from this project to the **root** of the repository. `index.html` must be at the root, not inside another nested folder.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Set the branch to **main** and the folder to **/(root)**, then click **Save**.
6. Wait for the Pages deployment to finish. The site address will be `https://YOUR-USERNAME.github.io/` for the personal repository, or `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/` for a project repository.
7. Each time you update and commit files to the selected branch, GitHub Pages will publish the changes automatically.

No custom domain is required. GitHub provides the hosted `github.io` address for free public repositories.

## Contact form note

Because GitHub Pages is static hosting, the included contact form does not send or store messages on a server. It opens the visitor's default email application with a pre-filled email addressed to `alasdairmwase@gmail.com`. For a hosted form that works without an email app, connect a form service or add a backend later.

## Customisation

- Change colours and typography near the top of `style.css` in the `:root` variables.
- Update the navigation on each HTML page if you add or rename pages.
- Adjust page copy directly in the relevant HTML file.
- The JavaScript respects the visitor's reduced-motion setting.
