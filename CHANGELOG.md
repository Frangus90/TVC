# Changelog

All notable changes to TVC will be documented in this file.

## [0.15.5] - Unreleased

### Watch History

- When you match a Plex play, TVC now searches TMDB by title alone so an incorrect year won't hide the right movie or show.

## [0.15.4] - 15.11.2026

### Watch History

- When a Plex play is not matched to a TVC title, choose the matching TMDB result to add it to your tier list and open its full details. It stays out of your tracked shows or movies.
- TVC remembers that match, so you can open the details directly next time.

## [0.15.3] - 15.11.2026

### Navigation

- Statistics now lives inside **Data/Stats**. **Watch History** has its own sidebar tab for TV shows and movies.
- Your last-used page setting still opens the right place if it previously pointed to Statistics.

### Watch History

- Watch History now includes new Plex plays, even when a movie or show has not been added to TVC.
- Browse TV episodes and movies in separate tabs. Saved titles open their usual details; other Plex plays open a read-only preview.
- New plays appear while TVC is open. Plex must be set up to send scrobbles to TVC; older plays are not imported.

## [0.15.2] - 09.11.2026

### Racing

- In **Data → Sync**, you can now refresh the racing series you follow automatically every day, week or month. Turn on **Every day** to pick up schedule corrections without pressing Refresh.
- **Sync All** now includes Racing. Check **Data → Sync** for results and retry any feeds that failed. The racing calendar and reminders update after a refresh.

### Notifications

- In **Settings → Notifications**, choose to automatically clear notification history after **1 day**, **1 week** or **1 month (30 days)**. It is turned off by default.
- This clears older notifications, including unread ones, when you save the setting, when TVC opens and while it is running.

### TV Show Sync

- Fixed an episode sync error when saved episodes move or change numbering. Watch history, schedules, ratings and tags stay attached to the episode.
- Sync errors now identify conflicting episode IDs and shows more clearly. A failed sync keeps the saved data intact.

## [0.15.1] - 24.10.2026

### TV Shows and Movies

- Click a title's eye button to **Mark as watched**, then click it again to **Mark as unwatched**. This works in poster and list views, including tier-only titles.
- Show and movie details have the same watched/unwatched button beside **Remove**.
- For shows, the button changes every saved episode, including specials and future episodes already listed. Sync episode information first if a show has no saved episodes. Marking a title as watched keeps any existing watch dates.
- Refreshing a show now updates its library watched status when new episodes are found, so the eye button offers the correct next action.
- Poster cards now give tiers and action buttons their own rows. Titles, metadata and badges stay aligned, so a longer tier name such as **S – Masterpiece** no longer shifts the controls. Very long titles and tier names show their full text on hover.

### Tier Lists

- Choose **Shows** or **Movies** as your default in **Settings → Tier List**. Your preferred list opens each time you visit Tier lists, without changing your rankings.

### Data Management

- In **Data → Sync**, choose **Accept failure** to clear an acceptable error from the outstanding failures. Accepted errors stay in sync history, and future full syncs still try those titles again. Use **Undo** to bring an error back before starting another sync.

## [0.15.0] - 13.10.2026

### Focus Redesign

- TVC has a new look with clearer navigation, more readable text, and consistent controls throughout the app.
- Page headers keep their titles and controls together in one or two rows, leaving more room for your library and calendar.
- Calendar, TV Shows, and Movies now have their own pages. Browse your library with posters or a text list, search saved titles, and filter between tracked and tier-only titles.
- Search your saved shows and movies from the top bar, or press **Ctrl K**.
- Settings, Data Management, and Statistics now open as full pages, with more space for sync results, history, and connected services.
- Calendar titles open their details. Use the separate watched button to change watch status; scheduling and right-click shortcuts are still available.
- Watched episodes and movies are easier to spot on the calendar: a clear **✓ Watched** badge, stronger background and border, and a filled watch button appear in Month, Week, Agenda and day details. Titles stay readable.
- Tier lists, awards, racing, notifications, and exported images share the updated appearance.
- Your custom colours, text size, compact spacing, hidden posters, tiers, and saved history are kept.
- Archived tier-only titles now appear in **Data Management → Archive**, where you can restore them.

### Settings

- Tier presets and edits now stay in a draft until you choose **Apply**. The confirmation explains that applying clears previous movie and TV show rankings while keeping your titles and watch history.
- Tiermaker searches let you review matches before changing your saved tiers or importing titles.
- Fixed missing racing series in Settings, unreliable preference saves, and custom colour validation.
- Plex startup failures remain visible, and Sonarr/Radarr import results let you read every reported issue.
- **General** lets you choose your startup page, remember the calendar view and filters, and decide whether closing TVC keeps it in the tray or quits. Installed releases can also start with Windows, including in the tray.
- Choose a preferred movie release country for digital and physical dates. Original theatrical dates and years stay consistent; sync your movies to update saved dates.
- **Appearance** has a separate poster-size setting and simpler controls for colours, text, and spacing.
- **Notifications** has quiet hours, a test button, and one menu for Windows alerts. Quiet hours silence alerts while keeping their history.
- Plex and Sonarr/Radarr are together under **Integrations**. You can test saved servers without editing them, and Plex setup instructions stay out of the way once connected.
- Racing settings let you switch between followed series and all series, and explain when notification settings prevent reminders.

### Colourblind Support and Readability

- **Settings → Appearance → Colourblind-friendly colours** now uses blue and orange for results across the app, with a small preview to help you choose.
- Calendar states, award picks, sync results and notifications use clearer words and symbols. Award picks say **Correct**, **Incorrect** or **Pending**, and new notifications show **Unread**.
- Brighter status text, clearer selection checks and readable button text make the dark theme easier to use, including with custom accent colours.
- Calendar Month and Week views keep day columns readable in smaller windows, with horizontal scrolling when needed.
- Tier and racing names stay readable alongside their chosen colours. Your saved tier colours and rankings are kept.

### Data Management

- Data is organised into **Overview**, **Sync**, **Backups**, **Archive**, and **Maintenance**, with shorter headers and clearer status summaries.
- Sync shows skipped titles and why they were skipped, keeps your last five runs, and preserves the full-run results when you retry failures. You can stop after the current title finishes.
- Create or restore backups from their own tab. Optional automatic local backups run daily, weekly or monthly and keep five recent backups by default; they start off disabled.
- Backups can include your appearance, notification, calendar and racing preferences for moving to another laptop. Connection credentials and computer-specific setup stay excluded. Older backups still work.
- Archive supports title/year search, TV/movie filters, opening details, and clearer restore progress. Duplicate comparisons show years and TMDB links before you choose which entry to keep.
- Maintenance groups duplicate checks, cleanup and show matching. Database size, optimisation and development tools stay under Advanced maintenance.
- Cleanup now previews and confirms removal, and keeps episode watch history, schedules, ratings, tags, and unresolved titles protected.
- Fixed outdated show-matching results and overlapping matching/deletion actions. Search failures now show an explanation and a retry option.
- Duplicate merges refresh library search and navigation counts, with clearer feedback if the display cannot reload.
- Data failures use clear error messages instead of success styling or misleading empty counts.
- Movie syncing uses one release country for the whole run, and the library status requires both movies and shows to have synced successfully.

## [0.14.8] - 10.10.2026

### Movies

- Fixed older movies showing a recent re-release date as their original theatrical release. This also corrects their year in tier-list searches after syncing.
- Digital and physical release dates now use the earliest release listed by TMDB, instead of sometimes picking a later edition.
- To correct dates already saved in your library, open **Data Management → Sync** and click **Sync now** under **Movies**. This includes tier-only movies.

## [0.14.7] - 10.10.2026

### Tier Lists

- Search your tier list by year: enter `2026` to highlight movies released that year, or shows that first aired that year. You can still search by title.
- Find several years at once by separating them with commas, such as `2025,2026`.

## [0.14.6] - 17.09.2026

### Backups and Saved Data

- Backups now include more of your personal data, including award picks, Plex title corrections, and watch history. Before restoring, you can see what the backup contains and what it leaves out.
- Backup files are checked before restoring to help protect your existing library from incomplete or damaged files.
- Fixed problems removing imported titles and losing saved details when combining duplicate shows.
- Episodes with watch history, ratings, tags, or planned dates are kept even if TMDB removes them.
- Development and release versions now keep their data separate, so testing the app does not affect your regular library.

### Calendar and Watch History

- Marking something as watched again no longer changes the date you originally watched it. This also applies when marking several episodes at once or watching through Plex.
- New episodes follow updated air dates while dates you chose yourself stay in place. Archived shows stay off the calendar.
- Fixed missing racing sessions and incorrect statistics around day boundaries and clock changes.

### Plex, Racing, and Awards

- Fixed Plex errors with special characters in titles. When a title match is uncertain, TVC avoids marking the wrong item as watched.
- A failed racing calendar update keeps your existing events, and reminders respect your latest settings.
- Racing and Awards now show failed updates and let you retry them. You can see when an update was attempted and when one last finished successfully.
- Requests that get stuck now time out and report an error.

### Other Improvements

- Search results and title details no longer jump back to an earlier selection when loading finishes out of order.
- Clearer error messages when adding titles, saving picks, or making other changes fails.
- Improved keyboard navigation in Settings and confirmation dialogs, and recovery when a page fails to display.
- Removed notification options that did not yet do anything.
- Improved startup reliability, added checks before releases, and included security fixes.

## [0.14.5] - 16.09.2026

### A New Home for Syncing

- Find **Sync All** under **Data Management → Sync**. Update your TV shows and movies together or separately, follow the progress, and see the results of the latest update.
- If some titles fail to update, you can see which ones failed and retry just those titles. TVC also tells you if the previous update was interrupted.
- Choose **Every day**, **Every week**, or **Every month** for automatic updates, with separate choices for shows and movies. Automatic updates start turned off.
- Automatic updates run while TVC is open, including when minimized to the tray. If the app was closed when an update was due, it catches up after you reopen it.
- Sync All also updates archived titles and titles in your tier lists. Manually added titles and older shows that still need matching to TMDB are skipped.

### Safer Updates

- An incomplete download of a TV season no longer replaces your saved episodes, helping protect your watch history, ratings, tags, and planned dates.
- Episodes you remove from the schedule stay unscheduled after an update.
- Refreshing a movie now fetches its latest details instead of showing an older saved copy.
- Prevented two full-library updates from running at the same time.

### Dates and Times

- Dates now consistently use **DD.MM.YYYY**, and times use the **24-hour clock**, such as **16.09.2026 20:30**.
- This also applies to sync results, awards, scheduling, racing, and exported images. Times follow your computer's local timezone.

## [0.14.4] - 15.09.2026

### Awards Predictions

- Past predictions now stay under Predict → Prediction history, with the History tab dedicated to winners and nominees.
- Ceremony History includes a “View your predictions” shortcut when you have saved picks, so you can open their results directly.
- Missing results show as pending in the app and exported picks instead of being marked wrong.
- Emmy refresh also retrieves the six categories moved to the Creative Arts ceremony, so their winners and prediction scores update correctly.
- Preserve saved picks across nominee spacing and punctuation changes, including Wikipedia's nonbreaking-space templates. Unmatched saved nominees remain pending instead of being deleted.
- Prediction scores accept either winner when a category has a tie.

## [0.14.3] - 28.07.2026

### Data Cleanup

- Cleanup no longer suggests deleting episodes that belong to tier-only shows (tier data is now independent of calendar cleanup)
- Removing a tier-only show from a tier list now also removes its episodes, so they no longer appear as orphaned episodes in cleanup

## [0.14.2] - 13.07.2026

### Calendar

- **Open details from the day view**: In the day pop-up, click a show's name/poster or a movie to open its full details — no more hunting for it in the sidebar list

## [0.14.1] - 09.07.2026

### Navigation

- **Sidebar tabs no longer overflow at narrow widths**: With five tabs, the labels could stop fitting and spill over the calendar when the sidebar was resized. Below 340px the tab row now switches to larger icon-only tabs — labels return when you widen the sidebar, and tooltips are always available
- **Color-coded, more distinctive nav icons**: Each tab now has its own icon color (Shows purple, Movies blue, Racing red, Tiers green, Awards gold), and Movies/Awards use more distinctive icons (clapperboard, trophy) so the icon-only row is easy to parse at a glance

## [0.14.0] - 09.07.2026

### Awards

- **New Awards section**: Browse Oscar and Emmy nominations and 20 years of history, and play a "guess the winner" game for upcoming ceremonies. Data is pulled live from Wikipedia with a Refresh button and cached locally, so new nominations and winners arrive without shipping an app update. Each ceremony is discovered automatically by edition, so future ceremonies show up on their own
- **Winner predictions**: For a ceremony whose nominations are out but the winners aren't announced yet, pick one nominee per category. Once the winners are in, the ceremony shows your picks highlighted green (correct) or red (missed) with an overall score. Upcoming ceremonies without nominations yet show when nominations are expected and the ceremony date
- **Export your picks**: Save your predictions for a ceremony as a shareable image (only the categories you picked, with correct/missed marks once winners are known)

### Navigation

- **Tiers is now a top-level sidebar tab** — alongside Shows, Movies, Racing, and the new Awards — instead of a calendar view-mode. The Month/Week/Agenda switcher is now calendar-only
- **Archive moved to Data Management**: Archived shows and movies are now viewed and restored under Data Management → Archive, keeping the main navigation focused on browsing

## [0.13.5] - 28.06.2026

### Fixes

- **Adding shows and movies actually persists now**: The real cause of the "green checkmark but the show disappears on restart" bug was in `add_show` / `add_movie`. The `ON CONFLICT(id) DO UPDATE` clause refreshed metadata but never reset the `tier_only` and `archived` flags, so re-adding a show that was already in a tier list (or archived) silently updated the row and left it hidden from the tracked-shows view. Adding from search now always promotes the row to fully tracked. The v0.13.4 CSP change was real but unrelated — it cleared the console noise, not this bug

## [0.13.4] - 28.06.2026

### Fixes

- **Adding shows and movies now persists**: The Content Security Policy was missing `http://ipc.localhost`, the URL Tauri's IPC custom protocol uses on Windows. Every `invoke` call was blocked at the fetch layer and forced onto the postMessage fallback, which silently dropped writes like `add_show` and `add_movie` — search would show the green checkmark, but the show was never saved and was gone on restart. Allowing `ipc:` and `http://ipc.localhost` in `connect-src` restores the native IPC channel and clears the wall of "Refused to connect" / "IPC custom protocol failed" errors in the DevTools console

## [0.13.3] - 19.06.2026

### Tier List

- **Export tier list as an image**: A new "Export Shows" / "Export Movies" button (label follows the active sub-tab) in the Tier Rankings header saves the full tier list — every tier, plus the Untiered section — as a single PNG file at retina resolution, regardless of how many items the list contains, so a long list can be shared without being cut off by a screenshot

## [0.13.2] - 15.06.2026

### Tier List

- **Drag-and-drop is back**: Posters can be dragged within a tier to reorder, between tiers to reassign, or onto the Untiered row to clear their tier. The previous removal was driven by a Tauri/Webview2 interaction with HTML5 drag events; this rebuild uses `svelte-dnd-action` and disables Tauri's native file-drop interception so HTML5 drag events reach the app reliably on Windows
- **Always-visible Untiered drop target**: The Untiered section now renders even when empty, so dropping a poster there clears its tier without having to open the three-dot menu
- **Click the checkmark to untick a show**: In the Add to Tier List modal, the green checkmark next to an already-added show is now clickable — clicking it removes the show from the tier list (or just clears the tier on a tracked show), so a wrong tier pick can be corrected without closing the modal

## [0.13.1] - 14.06.2026

### Tier List

- **Archived items in tier lists**: Shows and movies you've archived can now be added to and stay in tier lists — archiving and tier placement are independent, so a finished series keeps its rating without reappearing in the active library
- **Visible errors when adding fails**: The "Add to Tier List" modal now surfaces the underlying TMDB or database error in a dismissable red banner if an add fails, instead of silently doing nothing
- **Tracked shows no longer falsely "already added"**: Search results in the tier modal no longer mark untiered tracked shows as already-in-list, so they can be placed into a tier directly from the modal
- **Detail view picker stays in sync**: Changing a tier from a show's or movie's detail view refreshes the picker immediately — no reopen required
- **Manual entry ID collisions**: Custom (non-TMDB) entries now use a timestamp-based ID with retry on collision, eliminating the rare case where two rapid manual adds could fail

### Removed

- **Tier list drag-and-drop**: The drag-to-rearrange interaction has been removed — it was unreliable on Windows due to a Tauri/Webview2 interaction with HTML5 drag events. Tier assignment, removal, and tracked/tier-only promotion remain available via the three-dot menu on each poster

## [0.13.0] - 07.06.2026

### Sidebar

- **Quick archive from the sidebar**: Each show and movie row now exposes a hover Archive button next to the existing Remove button — archiving no longer requires opening the detail view. Calendar entries for the archived item are cleared immediately, matching how the detail-page Archive already behaves
- **Resizable sidebar**: The sidebar can be resized by dragging its right edge (VS Code style). Width is clamped between 200px and 500px (and capped at 50% of the window) and persists across app restarts. Collapsed mode keeps the fixed 64px width and hides the handle
- **Long-title overflow fix**: Long show and movie titles now truncate cleanly instead of overlapping the row action buttons

## [0.12.0] - 06.06.2026

### Racing Calendar

- **Session-level times for more series**: F2, F3, F1 Academy, Formula E, and IndyCar now surface individual sessions (practice, qualifying, sprint, race) instead of race-day-only entries, using the sportstimes/f1 motorsport calendar feeds as the new primary source
- **Fallback ICS URL per series**: Each series can now define a secondary feed. If the primary fetch fails (network error or non-2xx), the app automatically retries against the fallback before giving up — applied across F2, F3, Formula E, IndyCar, WEC, NASCAR Cup, WRC, DTM, and Extreme E
- **Corrected misrouted feeds**: IMSA, NASCAR Xfinity, NASCAR Truck, DTM, Supercars, Super GT, Extreme E, and WorldSBK were all pointing at the wrong shared Google Calendar IDs in the previous seed — each now resolves to its correct dedicated TooMuchRacing calendar, restoring race-day data that was previously missing or duplicated
- **motorsportradar SUMMARY parsing**: Added support for the `Series - Event, Session` format used by motorsportradar.com feeds so WEC, NASCAR Cup, WRC, and DTM events split correctly into title + session name for the calendar and notifications

## [0.11.0] - 31.05.2026

### Metadata Provider

- **TMDB-only metadata**: TV shows now use TMDB as the single source of truth, replacing the previous TVDB integration. All show details, episodes, cast, trailers, and search results come from one provider, and the Open-in-Browser action on a show points to themoviedb.org
- **Automatic library migration**: Existing libraries are auto-mapped on first launch via TMDB's external-id lookup — show IDs, episode IDs, watched/scheduled state, ratings, tier placement, cast/crew records, title mappings, and Plex scrobble history are all rewritten in place with a progress modal, and old TVDB-format backups are remapped during restore
- **Quarantine resolver for unmapped shows**: Shows that TMDB can't auto-resolve are flagged in Data Management with a dedicated resolver where you can search TMDB manually to finish the mapping or delete the entry — affected shows surface a clear CTA in the show detail view instead of silently failing sync/trailer/cast actions
- **English-first metadata with original-language fallback**: Show titles, overviews, and episode names now request `en-US` from TMDB, falling back to the show's original language (e.g., Japanese for anime) only when an English translation isn't available — gives consistent English-by-default output without leaving anime/foreign shows with empty fields

### Migration Notes

- **Season 0 specials may show as unwatched**: TMDB catalogs behind-the-scenes content, trailers, and recaps (Season 0 entries) more sparingly than TVDB. After migration, watched/scheduled state on these aux entries may be lost. Main-series progress (Season 1 onward) is preserved 1:1
- **Already-migrated libraries with non-English titles**: If your library was migrated on a build before the en-US fix landed, anime / regional shows may still display their original-language titles. Open Data Management and click **Sync All** once — it refetches every show with the new language preference. New first-time migrations and v1.0 backup restores get English titles automatically

## [0.10.7] - 07.05.2026

### Sonarr Import

- **Import Filters**: Sonarr library import now has a filter dropdown for monitored and continuing shows, with select-all/import actions limited to the filtered results

## [0.10.6] - 18.04.2026

### Bug Fixes

- **Calendar Stale After Sync**: Syncing all data, refreshing a single show, or refreshing a single movie now reloads the calendar view — episodes that moved days on TVDB (or movies with shifted release dates) appear on their correct day immediately instead of requiring navigation or a restart
- **Show Detail Blanking During Sync**: The show detail modal no longer blanks out with a full-screen spinner while syncing — the episode list stays readable during the fetch, matching how movie detail already behaved
- **Update Modal H2 Headers**: Version headers like `## [X.Y.Z]` from CHANGELOG notes now render correctly in the update dialog instead of appearing as raw text (H2 version lines are skipped since the modal header already shows the version)

## [0.10.5] - 11.04.2026

### Bug Fixes

- **Update Modal Markdown**: Fixed update dialog not rendering `**bold**`, `` `code` ``, and em dashes — inline markdown now displays correctly
- **Tier Search Modal Category**: Search modal now defaults to the correct category (shows/movies) based on which tier list tab is active

## [0.10.4]

### Tier List Improvements

- **Hover Preview**: Hovering over a poster in the tier list shows a 2x enlarged version

### Tier Rating Simplified

- **Tier Dropdown Everywhere**: Replaced star ratings with the tier dropdown picker in show and movie detail views — rating is now always a direct tier assignment
- **Removed Star UI**: Removed `RatingWidget` and `StarRating` components — the tier system no longer has a star abstraction layer

## [0.10.3]

### Tier List Search

- **Find in List**: Search bar in the tier view header lets you quickly locate movies or shows — matching items get highlighted with an accent ring while non-matches fade out

## [0.10.2]

###

- **More bug fixes**

## [0.10.1]

### Bug Fixes & Reliability

- **Data Safety**: Add/import operations now use UPSERT instead of INSERT OR REPLACE — user data (ratings, tiers, notes, watch status) is no longer wiped when re-adding an existing show or movie
- **Transaction Safety**: Tier preset apply, tier reorder, tier delete, and duplicate merge operations are now wrapped in database transactions for atomicity
- **Negative ID Support**: Manual entries with negative IDs are now accepted by the backend validator
- **Tier List Filter**: Movies query now correctly includes items with NULL archived status, matching the shows query behavior
- **Lazy Load Error Handling**: All dynamically imported components now have `.catch()` handlers to prevent silent failures
- **Runtime Display**: Movies with 0-minute runtime now correctly show "0m" instead of nothing
- **Data Management**: Negative byte values no longer cause NaN display in the format helper

## [0.10.0]

### Decoupled Tier List System

- **Tier-Only Entries**: Rank shows and movies in tier lists without tracking/following them — no episode syncing, no calendar clutter
- **Customizable Tiers**: Fully customizable tier names, colors, drag-to-reorder, add/remove — Tiermaker-style
- **Tier Presets**: Choose between 10-Star, 5-Star, or fully Custom tier layouts
- **Manual Entries**: Add shows/movies not found in TVDB/TMDB as manual entries with negative IDs
- **Smart Rating Widget**: Star ratings for star presets, tier picker dropdown for custom presets — adapts automatically
- **Tier Search Modal**: Dedicated "Add to Tier List" modal with TVDB/TMDB search and manual entry modes
- **Tiermaker Import**: Paste HTML from any Tiermaker list to bulk-import items — auto-creates matching tiers, batch-searches TMDB/TVDB, and supports manual matching for unresolved items
- **Context Menus**: Move items between tiers, promote/demote between tracked and tier-only, remove from tier list
- **Detail Modal Integration**: Rate shows/movies from their detail modals; tier-only items hide calendar-specific controls
- **Backup Support**: Tier data included in backup/restore with backwards-compatible JSON format
- **Tier List Settings Tab**: New settings tab for managing tiers, presets, and Tiermaker imports

## [0.9.5]

### Unified Settings

- **Single Settings Modal**: Consolidated all 5 settings panels (Appearance, Notifications, Racing, Plex, Arr) into one modal with vertical tab navigation
- **Sidebar Cleanup**: Replaced separate Arr and Plex buttons with a single Settings gear button
- **Appearance Overhaul**: Reorganized into Theme, Layout, and Accessibility sections with accent color presets, cleaner toggles, and a Reset to Defaults button
- **Collapsible Racing Categories**: Racing settings categories (Formula, Endurance, etc.) are now collapsible with series counts
- **Consistent Navigation**: All settings entry points (sidebar, notification center, race calendar) now open the unified modal on the correct tab

## [0.9.4]

### Accessibility

- Fixed missing `aria-label` attributes on all toggle buttons in Notification Settings and Racing Settings
- Fixed notification popup using a non-interactive element for click handling

## [0.9.3]

### In-App Notification System

- **Bespoke Notifications**: Custom in-app notification popups replace easy-to-miss Windows notifications — fully styled, positioned, and configurable
- **Notification Center**: Bell icon in the header with unread badge, dropdown panel to browse, filter, and manage all notifications
- **Notification Sounds**: Four synthesized sounds (Chime, Bell, Soft, Alert) via Web Audio API — no external files needed
- **Tray Notifications**: When the app is minimized to the system tray, notifications automatically fall back to OS notifications so you never miss an event
- **Per-Category Toggles**: Enable or disable notifications independently for Racing, Plex, Premieres, Updates, and System events
- **Display Settings**: Configure popup position (4 corners), auto-dismiss duration, max visible popups, and sound volume
- **Plex Integration**: Plex scrobble events (episodes and movies) now trigger in-app notifications alongside the existing scrobble tracking
- **Racing Integration**: Racing session reminders now route through the unified notification system with tray fallback
- **Dev Testing**: Development-only panel to fire test notifications for each type individually or all at once

## [0.9.2]

### Bug Fixes

- **Timezone Fix**: Session times from ICS feeds with TZID offsets (e.g. MotoGP, Moto2, Moto3) are now correctly converted to UTC so the calendar always displays times in your local timezone instead of the venue's local time
- **Calendar Refresh Fix**: Refreshing racing data (or toggling series) now immediately updates the calendar view instead of requiring a month navigation or series removal/re-add

## [0.9.1]

### Bug Fixes

- **Config Save Fix**: Fixed notification config failing to save due to parameter name mismatch between frontend and backend
- **Config Data Loss Fix**: Fixed `UPDATE` vs `INSERT OR REPLACE` in racing config — previously wiped `last_refreshed` and `created_at` on every save
- **Color Reset Fix**: Fixed crash when resetting a series color to default (was sending `null` to a non-optional parameter)
- **Startup Race Condition**: Fixed racing scheduler querying the database before migrations finished, causing "no such table" errors on first launch

### Improvements

- **Change All Lead Times**: Replaced the non-functional "Default Lead Time" setting with a "Change All Lead Times" action that actually updates all enabled series at once
- **Responsive Filter Chips**: Series filter chips in the calendar now wrap to multiple lines instead of getting crushed at smaller window sizes
- **Code Cleanup**: Removed unused `get_upcoming_events` function (dead code)

## [0.9.0]

### Racing Calendar

- **Motorsport Tracking**: A dedicated Racing tab with its own month-view calendar for tracking motorsport sessions (practice, qualifying, sprint, race)
- **21 Pre-configured Series**: Formula 1, MotoGP, WEC, IndyCar, NASCAR, WRC, Formula E, and more — all ready to enable with one click
- **ICS Calendar Feeds**: Full season schedules pulled from public ICS/iCalendar feeds with manual refresh
- **Desktop Notifications**: Get notified before sessions start with configurable per-series lead times
- **Series Customization**: Override brand colors and ICS feed URLs per series
- **Filter by Series**: Click series chips above the calendar to filter the view to a single series
- **Session Details**: Click any day to see a detailed breakdown of all sessions with times, circuits, and series info

## [0.8.2]

### What's New

- **Clickable Version Number**: The version number in the sidebar footer is now a button — click it to see what changed in the latest update
- **What's New Modal**: Shows the changelog for the current version with section headers and bullet points, plus an expandable list of older versions
- **Auto-Show After Updates**: When you update to a new version, the What's New modal automatically opens on first launch so you never miss new features
- **Unseen Indicator**: A sparkle icon and accent dot appear next to the version number when there are unread changes
- **Dynamic Version Display**: The version number is now fetched from the app instead of being hardcoded

## [0.8.1]

### Add Button Feedback

- **Visual Confirmation**: When adding a movie or show from search results, the `+` button now shows a spinner while adding, then turns into a green checkmark once added
- Already-tracked items show the green checkmark immediately when search results load
- Prevents accidental double-adds by disabling the button during and after the add operation

## [0.8.0]

### Calendar Content Filter

- **Show/Movie Filter**: Added an All / Shows / Movies toggle in the header to filter what's displayed on the calendar
- Works across Month, Week, and Agenda views — hidden on Tier view since it has its own tabs
- Filter persists when switching between calendar views
- No re-fetch needed — switching is instant

### Data Management Cleanup

- **Removed History Tab**: Removed the unused History tab from Data Management — activity is already tracked in the Plex and Stats tabs
- Cleaned up related backend commands, database queries, and frontend code

## [0.7.9]

### Live Date & Time Tracking

- **Real-Time Clock**: The app now tracks the current system time with a 60-second tick, so date-dependent UI (aired vs upcoming) stays accurate even if the app is left open for days
- **Automatic Day Rollover**: At midnight the calendar automatically navigates to the new day and refreshes all episode and movie data

### Bug Fixes

- **Fixed unused imports in PlexSettings**: Removed unused `ExternalLink` import and `config` template variable
- **Fixed broken type re-exports**: Corrected `PeriodStatistics` to `PeriodStats` and removed non-existent `Toast` type export

## [0.7.8]

### Tier List Rankings

- **Tier View Overhaul**: Redesigned tier view with descriptive labels (Masterpiece, Excellent, Great, etc.) alongside star ratings
- **Click-to-Rate Menu**: Hover over any poster to reveal a 3-dot menu for quickly changing or removing ratings without drag-and-drop
- **Within-Tier Ordering**: Drag posters horizontally within the same tier to reorder them — order is saved and persists
- **Sidebar Sync**: Switching between Shows/Movies in the tier view now syncs the sidebar tab automatically
- **Improved Empty State**: Helpful icon and instructions shown when no items are rated yet
- **Show Names on Posters**: Item names now display below posters in the tier view for easier identification

### Bug Fixes

- **Fixed Duplicate System Tray Icons**: Removed redundant declarative tray icon config that caused two icons to appear when minimized

## [0.7.7]

### Single Instance

- **Prevent Multiple Windows**: The app now enforces single-instance mode - if you try to open TVC while it's already running, the existing window will be focused instead of opening a duplicate
- Uses `tauri-plugin-single-instance` to detect and handle duplicate launches
- When a second instance is launched, the existing window is shown, unminimized, and brought to focus

## [0.7.6]

### Date & Time Formatting

- **App-wide defaults**: All dates and times now use **D.M.YYYY** (e.g. 29.01.2026), **24-hour clock**, and your **PC's local timezone**
- **Plex Scrobbler**: Fixed scrobble timestamps using 12-hour clock, wrong timezone, and incorrect date format—now matches app defaults
- **Show modal**: Episode air dates and show first-aired dates in the TV show modal now display as D.M.YYYY instead of YYYY-MM-DD
- **Calendar, statistics, data management**: Day headers, watch history, relative dates, and "last synced" labels all use the new formatting
- **Centralized formatting**: New `dateFormat` utility ensures consistent parsing (including DB UTC timestamps) and display across the app

### Bug Fixes

- **Plex Scrobbler**: Scrobble log timestamps now show correct timezone (PC local) and 24-hour time

### Code Quality

- **Rust**: Resolved compiler warnings—unused variables in Plex webhook handler, dead code in validation helpers, removed redundant port check

## [0.7.5]

### Bug Fixes

- **Fixed Export Crash**: Fixed a critical bug that caused the app to crash when exporting data in release builds
- The issue was caused by a type mismatch between the database schema (REAL/f64 for ratings) and the backup structs (i32)
- All rating fields in backup/export structures now correctly use f64 to match the database schema
- Export functionality now works correctly in both development and production builds

## [0.7.4]

### Code Quality & Performance Improvements

- **Centralized Logging**: Replaced 105+ console statements with a structured logging system
- **Error Handling**: Standardized error handling patterns across the application
- **Type Safety**: Fixed all type safety issues, replaced `any` types with proper TypeScript interfaces
- **Database Optimization**: Consolidated duplicate database connections into a shared utility
- **Request Deduplication**: Prevents duplicate API calls when multiple components request the same data
- **Input Validation**: Added validation layer for all user inputs with sanitization
- **Accessibility**: Enhanced ARIA labels, keyboard navigation, and screen reader support
- **Error Boundary**: Added error boundary component to catch and handle unhandled errors gracefully
- **Centralized Configuration**: All configurable values now in one place for easier maintenance

### New Features

- **Exit Button**: Added exit button in header that fully closes the app (not just minimize to tray)
- **Confirmation Dialog**: Exit button shows a warning dialog to prevent accidental full closure

### Developer Experience

- **Type Organization**: Centralized type definitions in dedicated module
- **Documentation**: Added JSDoc comments to complex functions and utilities
- **Code Organization**: Better structure with dedicated utility modules

## [0.7.3]

### Sonarr & Radarr Integration

- Connect to your Sonarr and Radarr servers to import your library
- Add multiple servers and test connections before saving
- Browse your Sonarr library and import TV shows directly into TVC
- Browse your Radarr library and import movies directly into TVC
- See which items are already tracked before importing
- Select multiple items at once for bulk import
- Import results show how many items were imported, skipped, or failed
- Access ARR settings from the sidebar footer

### Plex Scrobbler

- Automatically mark shows and movies as watched when you watch them in Plex
- Built-in webhook server receives playback events from Plex
- Configure the webhook port (default: 9876)
- View recent scrobbles to see what was automatically tracked
- Smart title matching to link Plex content with your tracked shows and movies
- See which scrobbles were successfully matched and which weren't
- Requires Plex Pass subscription for webhook support
- Access Plex settings from the sidebar footer

## [0.7.2]

### Drag & Drop Rating

- Drag shows and movies to rate them in the Tier view
- Drag items from the sidebar and drop them on any tier row to set their rating
- Drag posters between tiers to change their rating
- Drop items on the "Unrate" zone at the bottom to remove their rating
- Click and hold to start dragging, release to drop

## [0.7.1]

### Half-Star Ratings

- You can now give half-star ratings to shows and movies
- Click the left half of a star for a half-star rating (0.5, 1.5, 2.5, etc.)
- Click the right half of a star for a full-star rating (1, 2, 3, etc.)
- Click the same rating again to clear it

### Rankings & Tier List

- New "Rank" tab in the sidebar shows your rated shows and movies grouped by star rating
- See your average rating and count of rated items at a glance
- New "Tier" view in the header alongside Month, Week, and Agenda
- The Tier view displays a visual tier list with poster thumbnails organized by rating
- Click any poster to open its detail page
- Switch between Shows and Movies using sub-tabs in both views

## [0.7.0]

### Theme Settings

- You can now hide TV and movie posters in the sidebar if you prefer a cleaner look
- When you enable both compact spacing and hidden posters, the sidebar becomes a simple text list
- The "Hide Posters" option also works in the episode scheduler and show/movie picker
- Find the "Hide Posters" toggle in Theme Settings

### Better User Experience

- **Smoother Dialogs**: Confirmation dialogs now match the app's design and look much nicer
- **Faster Search**: Search now starts automatically as you type, so you don't need to press Enter. You'll also see how many results were found
- **Loading Indicators**: When the app is loading your shows and movies, you'll see helpful loading animations instead of blank screens
- **Helpful Empty States**: When you don't have any shows or movies yet, you'll see friendly messages with buttons to get started
- **Visual Feedback**: Buttons and interactive elements now have smooth animations and better visual feedback when you hover or click them
- **Calendar Improvements**: Hovering over calendar items shows more information, and everything feels more responsive
- **Error Messages**: If something goes wrong, you'll see clear error messages with a "Retry" button to try again

### Episode Scheduler

- The episode scheduler is now much bigger, making it easier to use when you're tracking lots of shows
- The show and movie picker is also larger, so you can see more options at once without scrolling as much

### Search Improvements

- Search modals are now much larger, giving you more room to browse results
- The search window automatically adjusts its size based on how many results you get
- More results means a bigger window (up to a reasonable limit), so you can see more at once

## [0.6.9]

### Calendar Changes

- Movies won't automatically show up on your calendar when you add them
- You need to manually schedule movies for them to appear on the calendar
- Digital release dates are still saved and shown in movie details, but they won't clutter your calendar

## [0.6.8]

### Data Management

- Before cleaning up episodes, you can now see exactly which ones will be deleted
- The preview shows the show name, season, episode number, and episode title
- You can preview both orphaned episodes and episodes that haven't aired yet

## [0.6.7]

### Bug Fixes

- Fixed update notifications not showing release notes properly
- Release notes now display with proper formatting (headers, lists, etc.)

## [0.6.6]

### Backup & Restore

- You can now export all your data (shows, episodes, movies) to a backup file
- Import from a backup file to restore your data if needed
- Find this in Data Management → Overview tab

## [0.6.5]

### Network Display

- TV shows now show which network they're on in the calendar (e.g., "Fallout | Prime Video")
- This appears in all calendar views (Month, Week, and Agenda)

### Sync Improvements

- Fixed the refresh button so it works every time you use it
- Added a "Sync All Shows" button in Data Management to update all your shows at once
- Syncing now properly updates network information

## [0.6.4]

### Update Notifications

- Update notifications now match the app's design
- Release notes display with proper formatting
- You can see the download progress with a percentage

## [0.6.3]

### Trailers

- Watch trailers for movies and TV shows right from the app
- Trailers open in your browser

### Cast & Crew

- See who's in your favorite TV shows
- See cast and crew for movies
- All in the new "Extra Info" tab when viewing show or movie details

### Statistics Dashboard

- Track your total watch time
- See how many episodes and movies you've watched
- Check completion rates for your shows
- View your watch history timeline

### Data Management

- Find and merge duplicate shows if you accidentally added the same show twice
- Clean up episodes that are no longer needed
- Optimize your database to keep things running smoothly
- See a history of all changes you've made

### Bug Fixes

- Fixed an issue with statistics not displaying correctly

## [0.6.1]

- Improved how you select episodes in the episode picker
- You can now unschedule movies from your calendar
- Better handling of scheduled movies

## [0.6.0]

- Added support for tracking movies
- Search for movies, add them to your list, and schedule them
- Mark movies as watched just like TV episodes

## [0.5.7]

- Mark entire seasons as watched with one click
- Mark entire shows as watched at once
- Improved interface for batch operations
