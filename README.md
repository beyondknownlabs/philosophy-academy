# Philosophy Academy

A personal study app for Western philosophy. It includes ten lessons, philosopher profiles, schools and movements, a filterable timeline, concepts and arguments, and twenty quiz questions with explanations. The app also tracks bookmarks, notes, lesson completion, and quiz results.

## Publish from your iPhone

1. Open this repository in Safari and sign in to GitHub with the account that owns it.
2. On the repository, tap **Settings**. If that tab is hidden, swipe the row of repository tabs sideways or check the **…** menu at the end of the row.
3. Under **Code and automation**, tap **Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose **main**, choose **/(root)**, then tap **Save**. GitHub may take several minutes to publish. Return to **Settings → Pages** and tap **Visit site** when it appears.
5. Open [Philosophy Academy](https://beyondknownlabs.github.io/philosophy-academy/) in Safari. Tap **Share → Add to Home Screen**. If Safari shows **Open as Web App**, switch it on, then tap **Add**. If **Add to Home Screen** is missing from the Share sheet, scroll to **Edit Actions** and add it.
6. Open the icon while online and scroll to the footer. Once it reads **Available offline**, close the app, turn on Airplane Mode with Wi‑Fi off, and open it again. Try opening a lesson.

If the GitHub settings page is hard to navigate, [open the repository’s Pages settings directly](https://github.com/beyondknownlabs/philosophy-academy/settings/pages). If publishing stalls, tap the repository’s **Actions** tab and look for **pages build and deployment**.

[GitHub’s publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Apple’s Home Screen guide](https://support.apple.com/guide/iphone/iph42ab2f3a7/ios)

## Keep your notes and progress

The public site contains only the app and its study material. The app saves your notes, bookmarks, lesson completion, and quiz scores in local browser storage. There are no accounts, analytics, or uploads. Use the Home Screen app consistently. Safari, the temporary preview, and the installed app can keep separate copies of your study data.

- **Export**: In the app, tap **More → Settings & backup → Export backup**. Find `philosophy-academy-backup.json` in **Files → Downloads** or Safari’s Downloads list. If iOS opens the file in a preview, use **Share → Save to Files**. The JSON includes your notes. Keep it somewhere private, outside the GitHub repository.
- **Restore**: Open the app where you want to use the data, tap **More → Settings & backup → Restore backup**, select the JSON file from Files, and confirm. Restoring replaces that app’s current study data. Export before switching devices, reinstalling, or clearing website data.

## Add or edit a lesson from GitHub

The study material lives in [content.js](content.js). The site uses plain HTML, CSS, and JavaScript with no build step. To add one lesson from Safari:

1. Open `content.js` in the repository. Use the pencil icon to edit it. Duplicate a complete entry inside `LESSONS`, keeping commas between entries. Start with Epicurus as an example.
2. Give it a unique, lowercase `id` using letters, numbers, and hyphens. Keep existing IDs stable, since saved notes, bookmarks, and scores refer to them. Use an existing `era` and set `year` to a number for timeline sorting (negative for BCE). Update `dates`, `date`, `event`, `theme`, and the other descriptive fields.
3. Write the reading under `sections` as pairs of headings and paragraphs. Include a `prompt`, primary `reading` references, and `related` lesson IDs. Each quiz entry contains the question, answer choices, the correct answer’s position starting from **0**, and an explanation.
4. Commit the edit. Then open [sw.js](sw.js), change `VERSION` at the top to a new value such as `v2`, and commit that edit. Do this whenever you change the app or its study content so installed copies receive the new offline files. After Pages finishes publishing, visit the site online, close all open copies of the app, and open it again to let the update take effect.

Schools and concepts each have a title, category, explanation, and related lesson IDs in `content.js`. Timeline events associated with lessons appear automatically. Standalone events live in `EXTRA_EVENTS`.

## Artwork and fonts

- Epicurus portrait adapted from [*Portrait of Epicurus cropped noBG.jpg*](https://commons.wikimedia.org/wiki/File:Portrait_of_Epicurus_cropped_noBG.jpg), credited to Jamie Heath and modified by Wikimedia Commons contributors. This adaptation crops, recolors, and masks the image and is available under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
- DM Sans and Playfair Display are included under the SIL Open Font License. See [DM Sans OFL](assets/dm-sans-OFL.txt) and [Playfair Display OFL](assets/playfair-OFL.txt).
