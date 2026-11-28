# The Analyst's Notebook

A blog on finance, investing and banking. It is a plain website (HTML, CSS and a little JavaScript), so there is nothing to install and no build step. The code lives on GitHub and Cloudflare Pages publishes it for free.

## What's in this folder

| File / folder | What it is |
|---|---|
| `index.html` | Home page: the list of articles, topics and subscribe box |
| `about.html` | About the author |
| `posts/` | One file per article |
| `posts/_template.html` | Blank article to copy when writing a new one |
| `css/style.css` | All the colours, fonts and layout |
| `js/main.js` | Topic filter, subscribe box, SIP calculator |
| `404.html` | Shown when someone visits a link that doesn't exist |
| `favicon.svg` | The small icon in the browser tab |

## Before you publish

Your name (Kabuli Moharana) and email (kaboolis@outlook.com) are already filled in. The three sample articles are starter drafts: read them, edit them in your own voice, or delete them.

## Step 1 — Put the code on GitHub (no software needed)

1. Sign in at github.com (create a free account if needed).
2. Click **+** (top right) → **New repository**.
3. Name it `the-analysts-notebook`, choose **Public** or **Private**, and click **Create repository**.
4. On the next page, click the link **uploading an existing file**.
5. Unzip the folder on your computer. Open it, select **everything inside it** (not the folder itself), and drag it onto the GitHub page.
6. At the bottom, write a message such as "First version" and click **Commit changes**.

Check that `index.html` appears at the top level of the repository, not inside another folder.

## Step 2 — Publish with Cloudflare Pages (free)

1. Sign in at dash.cloudflare.com (create a free account if needed).
2. In the left menu open **Workers & Pages**, click **Create**, and choose the **Pages** option, then **Connect to Git** (Cloudflare sometimes words this "Import an existing Git repository").
3. Connect your GitHub account and pick the `the-analysts-notebook` repository.
4. Build settings:
   - Framework preset: **None**
   - Build command: *leave empty*
   - Build output directory: `/` (or leave empty)
5. Click **Save and Deploy**. In about a minute your blog is live at an address like `the-analysts-notebook.pages.dev`.

Cloudflare's screens change from time to time; if a button has a slightly different name, look for "Pages" and "Connect to Git".

### Using your own domain (optional)

In your Pages project, open **Custom domains** → **Set up a custom domain**, enter the domain (for example `analystsnotebook.in`) and follow the instructions. It is easiest if the domain is already managed by Cloudflare.

## Step 3 — Publishing a new article

1. On GitHub, open `posts/_template.html`, copy all its text.
2. In the `posts` folder click **Add file → Create new file**, name it something short like `ppf-explained.html`, paste, and edit the title, date and text. Click **Commit changes**.
3. Open `index.html`, click the pencil icon to edit, copy one `<li class="entry">` block, paste it at the top of the list and change the date, link, title, summary and topic. Commit.

Cloudflare notices every change on GitHub and updates the live site automatically within a minute or two.

## Changing the look

All colours are at the top of `css/style.css` (for example `--margin-red` for the red margin line and `--pen` for links). Change a value there and the whole site follows.

## Connecting a real newsletter (later)

The subscribe box currently opens the reader's email app with a request addressed to you. When you want a proper mailing list, sign up with a service such as Buttondown, Mailchimp or Substack and replace the form in `index.html` with the signup code they give you.
