ACE SURGICALS WEBSITE — HOW TO RUN IT YOURSELF
================================================

What's in this folder
---------------------
index.html     The page itself (text for services, clients, about, contact)
style.css      Colours, fonts and layout (brand colours are at the top)
app.js         Search, filters and the WhatsApp quote list (no need to edit)
products.js    THE CATALOGUE. Edit this to add/remove/rename products.
img/           Logo, favicon and product photos (img/products/)

You can preview it any time by double-clicking index.html.


1. Adding or changing products
------------------------------
- Put the new photo in img/products/ (square, white background, under ~150 KB
  looks best; .jpg, .png or .webp all work).
- Open products.js in Notepad (or VS Code), copy any line that starts with
  { name: ... }, paste it below, and change the name, category, photo file
  name and note. Keep the comma at the end of the line.
- Save and refresh the page.
- featured: true puts a product in the rotating showcase at the top of the
  page. Use photos with a plain white background for those.
- CATEGORY_PHOTOS (top of products.js) sets the photo on each department tile.
- ORDER_APP (very bottom of products.js) holds the Order Desk link, its item
  count and category counts. Update the numbers when the Order Desk's product
  list changes; the website shows them in several places automatically.
- PACKAGES (bottom of products.js) are the ready-made bundles. Each item must
  match a product name exactly.


2. Putting it online for free (GitHub Pages, ~15 minutes)
---------------------------------------------------------
You already have a GitHub account (anguschuks) from the Order Desk app.
1. On github.com click New repository. Name it: ace-surgicals-website. Public.
2. Click "uploading an existing file" and drag in EVERYTHING in this folder
   (index.html, style.css, app.js, products.js, README.txt and the img folder).
   Click Commit changes.
3. Settings > Pages > Source: "Deploy from a branch", Branch: main, / (root). Save.
4. After a minute the site is live at:
   https://anguschuks.github.io/ace-surgicals-website/
To update later: open the repo, upload the changed file(s), Commit. Live in ~1 min.

(Alternative: app.netlify.com/drop — drag this whole folder onto the page.)


3. Getting a proper domain back
-------------------------------
acesurgicalsltd.com was not renewed and is now listed for resale
(about US$195 via Afternic/GoDaddy as of 28 Nov 2026). Options:
  a) Buy it back so old letterheads, profile and Google listing stay correct.
  b) Register a new one in YOUR OWN name, e.g. acesurgicals.com.ng or
     acesurgicals.ng (Nigerian registrars such as Whogohost, Qservers,
     Web4Africa), usually much cheaper.
Whichever you choose: register it with your own email and turn on auto-renew,
so you never depend on a developer again.

Connecting the domain to GitHub Pages:
- In the repo: Settings > Pages > Custom domain > type www.yourdomain > Save,
  then tick "Enforce HTTPS" once it appears.
- At your domain registrar's DNS settings add:
    CNAME   www   anguschuks.github.io
    A       @     185.199.108.153
    A       @     185.199.109.153
    A       @     185.199.110.153
    A       @     185.199.111.153
- Wait up to a few hours for it to take effect.

After it's live: update the website link on your Google Business Profile,
WhatsApp Business profile, letterhead and corporate profile.


Contacts used on the site
-------------------------
WhatsApp quotes go to: +234 907 760 0522  (change WHATSAPP at the top of app.js)
Email: acesurgicalsltd@gmail.com
