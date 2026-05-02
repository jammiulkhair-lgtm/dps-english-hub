# DPS English Hub

DPS English Hub is an installable web app for English faculty planning and coordination. It runs in a browser, can be hosted online, and supports app-style installation on phones and laptops when served from a secure web address.

## How Teachers Will Use It

1. Open the hosted link.
2. Choose **Install app** if the browser shows the option.
3. Use the dashboard, class repository, lesson plan builder, task analysis tool, rubrics, and announcements.

With Supabase connected, teachers can sign in, post shared announcements, and add shared faculty resources that appear for other signed-in teachers.

If Supabase is not connected yet, the app still opens in local mode. In local mode, announcements and resources stay only on the device where they were added.

## Teacher Login And Online Database

This app is prepared for Supabase, which gives the app teacher accounts and an online database.

1. Create a free Supabase project at `supabase.com`.
2. Open the Supabase SQL editor.
3. Copy everything from `supabase-schema.sql` and run it once.
4. In Supabase, open Project Settings > API Keys.
5. Copy the Project URL and the public publishable key. If Supabase only shows legacy keys, copy the public anon key.
6. Paste those two values into `config.js`.
7. Upload the updated files to GitHub Pages, Netlify, Vercel, or school hosting.

Never paste the Supabase service role key, secret key, or any private key into this app. Only use a public publishable key or the public legacy anon key.

Teachers can then open the hosted app, go to **Teacher login**, create an account, and sign in. Shared announcements and shared resources will sync for signed-in teachers.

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
- Edit `config.js` to connect or change the Supabase database.
- Edit `manifest.webmanifest` to change app name, theme color, and install settings.

After changes, refresh the hosted page. If teachers already installed the app, they may need to close and reopen it once.
