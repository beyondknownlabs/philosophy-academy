# Philosophy Academy

A personal study app for Western philosophy. It includes 46 built-in lessons, philosopher profiles, schools and movements, a filterable timeline, concepts and arguments, and quizzes with explanations. It includes 230 built-in flashcards, spaced repetition, and tracking for notes, bookmarks, lesson completion, and quiz results.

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

The public site contains the app and its built-in study material. Your imported lessons, flashcards, review history, notes, bookmarks, lesson completion, and quiz scores stay in local browser storage. There are no accounts, analytics, or uploads. Use the Home Screen app consistently. Safari, the temporary preview, and the installed app can keep separate copies of your study data.

- **Export**: In the app, tap **More → Settings & backup → Export backup**. Find `philosophy-academy-backup.json` in **Files → Downloads** or Safari’s Downloads list. If iOS opens the file in a preview, use **Share → Save to Files**. The JSON includes your notes. Keep it somewhere private, outside the GitHub repository.
- **Restore**: Open the app where you want to use the data, tap **More → Settings & backup → Restore backup**, select the JSON file from Files, and confirm. A version 3 backup replaces personal lessons and study data, including flashcards, review settings, schedules, and review history. Version 2 restores lesson and study data while retaining your current flashcards. Version 1 restores built-in study history and also retains personal lessons and their history. Export before switching devices, reinstalling, or clearing website data.

## Import and manage lessons on iPhone

1. Open **Library → Import lesson**. Paste lesson JSON and tap **Preview import**, or tap **Choose JSON file** to open a file from Files. **Download example JSON** saves an example you can open or give to ChatGPT to format your own lessons.
2. Review the lesson text and any matches. Matches include the same ID or a similar title, including matches within the same batch. A match defaults to **Skip this lesson**. **Keep as a separate lesson** saves the incoming content and produces a unique ID when needed. For a personal lesson, **Merge** adds new sections, readings, links, and quiz questions while keeping existing fields. **Replace** uses the incoming content. Both keep the existing lesson ID and its study history.
3. Tap **Confirm import**. The lessons appear in the library and search. Filter by **Level** to find introductory or advanced lessons. Use the same philosopher name as an existing profile to group lessons there. If a lesson uses a different spelling, choose the built-in profile under **Philosopher and timeline details** in the editor.
4. Open **Library → Manage lessons** to edit or delete imported lessons. Deleting a personal lesson removes its content from the library. Its study history stays on the device, so reimporting the same ID reconnects it.
5. Tap **Export lesson** on any lesson or **Export entire library** in Manage lessons to save reusable JSON to Files. These downloads contain lesson content. Use **Settings & backup** to save a separate copy that also includes personal study history.

## Review flashcards on iPhone

Tap **Review** in the bottom navigation or **Flashcards due today** on the dashboard. **Start daily review** queues ready cards, oldest due first, then introduces up to **10 new cards per calendar day** by default. Use **Filter your review** for a philosopher, lesson, era, level, or branch. The new-card allowance is shared across all filters. Change it under **Review settings**. A limit of 0 pauses new cards.

Tap a card to reveal the answer, then rate your recall. **Statistics** shows due cards, new/learning/review stages, recall accuracy, review history, difficult topics, streaks, and progress by philosopher and branch. **Difficult cards** practices cards last rated Again or Hard in a scheduled session. **Practice matching cards** revisits seen cards under your current filters. Both practice modes record activity without rescheduling cards or using the daily new-card allowance.

Use **Review → Card library → Create flashcard** to write a question and answer linked to a lesson. Personal cards support editing and deletion. Edits keep the card ID. Imported lessons with quizzes automatically get cards from their quiz questions, correct answers, and explanations. Reordering questions keeps the generated card IDs, and changing the words in a question creates a new card. If a lesson is removed, its flashcards become unavailable until a lesson with the same ID is restored.

### Scheduling rules

The app uses a local SM-2-style schedule with calendar-day intervals and a short relearning step. Ease starts at 2.5 and stays between 1.3 and 3.5. A daily session shows each queued card once. A relearning card can be reviewed again in another session once its delay expires.

| Rating | Next review |
| --- | --- |
| Again | 10 minutes. Reset the success count and move the card to learning. An established review card also loses 0.2 ease and records a lapse. |
| Hard | A learning card stays in learning and returns the next day. An established card advances by about 1.2×, at least one extra day. Ease drops by 0.15 and the success count stays the same. |
| Good | Good schedules one day with no prior success, at least six days after one prior success, and then multiplies the previous interval by ease. |
| Easy | A learning card graduates at four days. An established card advances by about 1.3× the previous interval multiplied by the increased ease. Ease rises by 0.15. |

Day-based reviews become ready at the beginning of their due date in the device’s local calendar. The app computes dates across daylight-saving changes by calendar day. Due today includes overdue cards and any later relearning steps due that same day. Recall accuracy counts Hard, Good, and Easy as recalled on scheduled attempts after a card’s first rating. Streaks count calendar days with any rating, including extra practice.

Built-in card keys are fixed in [flashcard-content.js](flashcard-content.js). One card’s key can be used on different lessons because the full ID also contains the lesson ID. Keep the full ID when adjusting wording so saved review schedules follow the card. The schedule and history work offline with cache version `v6`.

## Lesson JSON format

Start with the [JSON import template](lesson-import-template.json). You can paste or upload a single object, an array of lesson objects, or an object with a `lessons` array. The entire library export uses the last format and can be imported again.

- Required fields are `id`, `title`, `name` (the philosopher or topic profile), `era`, `theme` (the lesson topic), `summary`, and a nonempty `sections` array. Each section is a `[heading, text]` pair. Use a lowercase ID with letters, numbers, and hyphens, starting with a letter. Eras are Ancient, Medieval, Early Modern, Enlightenment, 19th Century, and Contemporary.
- `level` is Introductory or Advanced. It defaults to Introductory. `minutes` defaults to 8.
- Optional fields include `prompt`, the `reading` array of primary references, the `related` array of lesson IDs, the `relatedPhilosophers` array of names or profile IDs, and the `concepts` array of concept names. Known concepts and philosophers link to their entries. Other names display as text. The optional `quiz` array holds `[question, choices, correctIndex, explanation]` rows. In JSON, the correct answer’s index starts at 0.
- Optional profile fields are `dates`, `place`, and `bio`. To link a spelling variant to a built-in profile, use `philosopherId` with an existing built-in ID such as `descartes`. To show the lesson in the timeline, provide an `event` and an integer `year` (negative for BCE). An optional `date` sets the label.
- The built-in lessons live in [content.js](content.js) and have stable IDs. If you update files in the public app, bump the cache version in [sw.js](sw.js) in the same commit. After deployment, visit the app online, close all its open copies, and reopen it to load the update.

## Artwork and fonts

- Epicurus portrait adapted from [*Portrait of Epicurus cropped noBG.jpg*](https://commons.wikimedia.org/wiki/File:Portrait_of_Epicurus_cropped_noBG.jpg), credited to Jamie Heath and modified by Wikimedia Commons contributors. This adaptation crops, recolors, and masks the image and is available under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
- DM Sans and Playfair Display are included under the SIL Open Font License. See [DM Sans OFL](assets/dm-sans-OFL.txt) and [Playfair Display OFL](assets/playfair-OFL.txt).
