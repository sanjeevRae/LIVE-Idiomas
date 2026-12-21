# LIVE Idiomas Admin Setup

The public website works without a database. It shows the current default
content. After these steps, the admin page edits the live website.

## Your part, step by step

1. In cPanel, open **MySQL Databases**.
2. Create a new database. Example name: `liveidiomas`.
3. Create a new MySQL user with a strong password.
4. Add the user to the database. Give **All Privileges**.
5. Open **phpMyAdmin**. Select the new database on the left.
6. Click **Import**. Choose `database/setup.sql`. Click Go.
7. Click **Import** again. Choose `database/seed.sql`. Click Go.
8. In cPanel, open **Setup Node.js App**. Open the LIVE Idiomas app.
9. Add these environment variables:

   - `DB_HOST` = `localhost`
   - `DB_PORT` = `3306`
   - `DB_USER` = your MySQL user
   - `DB_PASSWORD` = your MySQL password
   - `DB_NAME` = your database name
   - `AUTH_SECRET` = a long random secret text, at least 32 characters, only you know it. Admin login stays locked without it

10. In cPanel Terminal, go to the app folder and create your admin:

    ```bash
    cd /home/tivvjjtwdv/liveidiomas.onewaynepal.com
    git checkout -- .
    git pull
    /home/tivvjjtwdv/nodevenv/liveidiomas.onewaynepal.com/24/bin/npm install --include=dev
    ADMIN_EMAIL=your@email.com ADMIN_PASSWORD='your-strong-password' DB_HOST=localhost DB_USER=your_db_user DB_PASSWORD='your_db_password' DB_NAME=your_db_name node scripts/create-admin.js
    /home/tivvjjtwdv/nodevenv/liveidiomas.onewaynepal.com/24/bin/npm run build
    mkdir -p tmp && touch tmp/restart.txt
    ```

11. Open the admin login page:

    `https://liveidiomas.onewaynepal.com/admin/login`

12. Login with the email and password from step 10.

## What you can edit

- Site content: hero title, hero text, hero image, WhatsApp, email,
  Instagram, footer, newsletter text.
- Blog: create, edit, delete, publish and unpublish posts.
- Testimonials: create, edit, delete, show and hide.
- Newsletter: see subscriber emails.

## Notes

- If the database stops, the public site still works with default content.
- Keep `AUTH_SECRET` and passwords private. Do not put them in GitHub.
- To change the admin password, run step 10 command again with a new password.
