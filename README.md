# John Arkoh Junior: portfolio

My personal portfolio, built with HTML, CSS, vanilla JavaScript and [daisyUI](https://daisyui.com). There is no build step: daisyUI is one ready-made CSS file in this folder.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | All the words, links and page structure |
| `css/style.css` | My colours, fonts and layout |
| `css/vendor/daisyui.css` | daisyUI 5: buttons, cards, badges, menu. Do not edit it |
| `js/script.js` | Phone menu, current-section highlight, footer year |
| `assets/images/profile.jpg` | Hero photo |
| `assets/images/a-year-with-me.jpg` | Screenshot on the A Year With Me card |
| `assets/images/favicon.svg` | Browser tab icon |
| `assets/icons/` | Skill logos and icons |

To preview the site, double-click `index.html`.

## Publish on GitHub Pages

1. On GitHub, create a **public** repository named exactly `java-thecreator.github.io`. Do not add a README, because this folder already has one.
2. Open the empty repository and choose **uploading an existing file**.
3. Drag in everything **inside** this folder: `index.html`, `README.md`, `css`, `js` and `assets`. `index.html` must sit at the top level, not inside another folder.
4. Select **Commit changes**.
5. Go to **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then the `main` branch and the `/ (root)` folder, and select **Save**.
6. Wait a few minutes, then open <https://java-thecreator.github.io/>.

If you use another repository name, the address becomes `https://java-thecreator.github.io/REPOSITORY-NAME/`. Update the three lines marked `(address)` at the top of `index.html` to match.

## Update the site later

**In the browser:** open the file on GitHub, select the pencil icon, edit, and commit.

**With Git**, clone the repository once:

```bash
git clone https://github.com/Java-thecreator/java-thecreator.github.io.git
```

Then, after each change, run these inside the folder:

```bash
git add .
git commit -m "Describe what changed"
git push
```

GitHub Pages republishes by itself. If you still see the old version, refresh with Ctrl + Shift + R.

## Where to change things

Everything below is in `index.html`. Search for the text shown.

| To change | Search for |
| --- | --- |
| Name, headline, introduction | `===== HOME` |
| About text | `===== ABOUT` |
| Skills | `===== SKILLS` |
| Projects | `PROJECT 1`, `PROJECT 2`, `PROJECT 3` |
| Labs and write-ups | `TO ADD A LAB` (copy the template there) |
| Email | `narutojohn43` (it appears twice on one line) |
| GitHub and LinkedIn profile links | `github.com/Java-thecreator` and `linkedin.com` (hero, contact and footer) |
| Title and sharing text | the `<head>` section at the top |

**Photo:** replace `assets/images/profile.jpg` with a new portrait image using the same file name. Then update its `alt` text in the hero, and `og:image:alt` in the `<head>`.

**Colours:** edit the theme at the top of `css/style.css`. `--color-primary` is the gold and `--color-secondary` is the blue.

**Skills:** copy one `<li class="tile">` block. Put the new icon in `assets/icons` and point the `src` to it.

**Using more of daisyUI:** component classes such as `btn`, `card` and `badge` work straight away. The examples on daisyui.com also use Tailwind classes such as `p-4` or `flex`. Tailwind is not installed here, so write that spacing and layout in `css/style.css`.

### When the Network Analyzer is finished

1. Change its badge from `badge badge-warning` to `badge badge-success`, and the text to `Completed, V1.0`.
2. Replace the `Repository coming soon` line with a button:
   `<div class="card-actions"><a class="btn btn-primary" href="YOUR-REPOSITORY-LINK">View the code</a></div>`
3. Change "Planned, not built yet" to "What it does", keep only what you built, and change the list class from `planned` to `feature-list`.
4. Remove `is-unfinished` from the `<article>` tag to drop the dashed border.
