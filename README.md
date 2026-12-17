# Special Healthcare Ghana Ltd website
## Firebase setup
1. Create a project at console.firebase.google.com and add a Web app. Paste its config into config.js.
2. Authentication: enable Email/Password. Under Settings > User actions, turn off sign-up.
3. Create a Firestore database, then paste firestore.rules into its Rules tab and publish.
## First admin (username and password)
1. Authentication > Users > Add user. Email: admin@specialhealthcare.local (it need not exist). Choose a strong temporary password.
2. Firestore: create `admins/<that user’s UID>` with field `username` = `admin`.
3. Create `logins/admin` with field `email` = `admin@specialhealthcare.local`.
4. Give the client the username `admin` and the password. He changes both under Admin > Settings.
Forgotten password: delete the user in Authentication, add it again, and move the admins document to the new UID.

## Run and deploy
Use VS Code Live Server locally. To deploy, import the folder into Vercel as a static site, then add the Vercel domain under Authentication > Settings > Authorized domains.
## Before launch
- Legal review of privacy and terms; add retention period, mission, vision, email and address.
- Public forms have no spam protection. Turn on Firebase App Check.

## CVs
CVs arrive on WhatsApp; the applicant attaches the file. Set the number in Admin > Settings (applyWhatsapp), or per vacancy. Starter vacancies show until Firebase is configured; then add them from Admin > Jobs.

## SEO
Replace https://your-domain.com everywhere (Ctrl+Shift+H in VS Code), deploy, then submit sitemap.xml in Google Search Console.
