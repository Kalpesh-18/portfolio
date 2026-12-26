# Kalpesh Ahire

This directory contains the public website. Resume.pdf is the original public download, including its contact information. The contact form opens a draft or copies it to the clipboard.

## Preview and publish

Open index.html locally or run `python -m http.server 8000`. The static files work without a build. For daily updates, use the included GitHub Actions workflow.

1. Copy the extracted contents, including the hidden .github directory, to the root of your GitHub repository. Use main as the default branch.
2. In Settings → Pages, select **GitHub Actions** as the source. Check that Resume.pdf and the site are ready for public access.
3. In Settings → Secrets and variables → Actions → Variables, create the repository variable `PORTFOLIO_PAGES` with value `enabled`.
4. Under Actions, select **Refresh profiles and publish Pages** and click **Run workflow** on main. This publishes the site. Check the job log for unavailable sources.

The workflow then runs on pushes to main and daily at 01:17 UTC (06:47 IST). Scheduled runs can be delayed. It uses the built-in GitHub token, with write access for saving changed snapshots. Branch protection can prevent that commit. In this case the current run still publishes fresh data but the next build starts from the last committed snapshot. Remove the variable to stop automatic publication. A branch-based static deployment without the workflow is also possible, but will only have the packaged snapshots and the on-demand GitHub profile fetch.

## Edit content

- Edit content/skills.js for category names, short highlights and full skill groups. Each list of individual skills is comma separated.
- Edit content/projects.js to change names or add an entry to additionalProjects. A new project automatically gets a card, a detail page and previous and next links. Use a group name from content/categories.js. For example, append a new object using this structure.

```js
const additionalProjects = [{
  title: 'Forecasting study',
  group: 'Applied ML',
  summary: 'Comparing estimates with observed demand.',
  skills: ['Python', 'Regression'],
  sections: [['Approach', 'I compared forecasts across time windows.']]
}];
```

Delete an added object to remove it. Keep the numeric IDs of built-in projects stable. Use the route array in scripts/navigation.js to change the project lineup. The first eight appear in the room and all appear under All projects. The three featured projects also have dedicated links in index.html and scripts/navigation.js. When retiring one, update those links and the corresponding model in scripts/gallery.js. Removing a link does not remove the underlying source from a public repository.

- Each custom case study and demo lives in projects/. Edit its story text there. The sample retrieval passages live in content/retrieval.js.
- Edit index.html for room copy, scripts/navigation.js for recruiter and résumé content, and scripts/directory.js for profiles and contact. Search the whole folder when changing email addresses.
- gallery.css contains layout and motion preferences. scripts/journey.js handles travel and environmental animation. Keep the deferred script order in index.html.
- Keep proprietary documents, additional résumés and private drafts outside this directory. Use synthetic examples only.

## Check an edit

Test room arrows in both directions, keyboard navigation, motion pause, recruiter return, skill search, project filters and the mobile layout. Drag featured objects with a mouse or use left and right arrow keys when the object is focused. Click or press Enter to open a project.

## Release checks

Run `python3 check_site.py` with Node.js available. The same checks run on pushes and pull requests through GitHub Actions. They check local references, structured data, JavaScript syntax and the résumé download. Review text and attachments manually before release.

The Pages workflow uploads only the public site assets and original résumé. Keep private files outside these folders. GitHub Actions requires no separate personal access token for this setup.

## Experience stories and testing

Edit the three questions and project links in scripts/navigation.js under experience. The first story opens automatically. The browser check follows each story to its project and back at five screen sizes. Run Browser checks manually in GitHub Actions after uploading the full repository including .github. This optional workflow uses Chromium, Firefox and WebKit. It does not publish the site.

## Off the clock

The daily updater in .github/sync_profiles.py saves changed values in content/profiles.js. Each source falls back independently to the most recent saved values or the starting figures in scripts/shelf.js. Dates indicate when the saved values changed.

- GitHub supplies public profile counts and a rolling contribution calendar. Streaks cover the displayed date range. The panel also requests fresh public profile counts when opened.
- LeetCode totals and skill breakdowns update separately via the public website’s GraphQL endpoint. Requests may be rejected or the schema may change.
- Hashnode supplies up to twelve recent posts. The two original articles retain archive links when their slugs match.
- The standalone HTML previews contain a fixed copy of the site. The scheduled updates apply to the GitHub Pages build.

## StatGo

The demo uses 78 synthetic sessions across seven days and five sites. It never reads browser history. The time totals, ranking, heatmap and CSV share the same filtered records. The generator and controls are in projects/statgo.js.
