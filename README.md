# DPS English Hub

DPS English Hub is an installable web app for English faculty planning and coordination. It runs in a browser, can be hosted online, and supports app-style installation on phones and laptops when served from a secure web address.

## How Teachers Will Use It

1. Open the hosted link.
2. Choose **Install app** if the browser shows the option.
3. Use the dashboard, class repository, lesson plan builder, task analysis tool, rubrics, and announcements.

Announcements are currently saved on each teacher's own browser. A shared faculty database can be added in the next phase.

## How To Put It Online

The simplest hosting choices are:

1. **Netlify Drop**
   - Go to Netlify.
   - Drag the whole project folder into the deploy area.
   - Share the published link with teachers.

2. **GitHub Pages**
   - Create a GitHub repository.
   - Upload these files.
   - Enable Pages from the repository settings.

3. **School Website Hosting**
   - Ask the school IT team to upload this folder to a secure HTTPS web directory.
   - Share the final URL with teachers.

For app installation to work properly, the app should be hosted on `https://`.

## How To Change The App

- Edit `index.html` to change sections and layout.
- Edit `styles.css` to change colors, spacing, and appearance.
- Edit `app.js` to change classes, templates, rubrics, announcements, and generated text.
- Edit `manifest.webmanifest` to change app name, theme color, and install settings.

After changes, refresh the hosted page. If teachers already installed the app, they may need to close and reopen it once.
