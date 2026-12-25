# Changelog

## [Unreleased]

### Added

- Exclude unwanted rows from screenshot-to-spreadsheet exports without deleting recognized text or edits. Recheck a row to restore it to copied text, CSV, and XLSX.

- Screenshot-to-spreadsheet: paste or upload one clear table image, recognize text in a cancellable local worker, review editable cells against source positions, and copy or download CSV/XLSX. Recognition assets are self-hosted, English printed-table limits are explicit, low-confidence values remain reviewable, and XLSX preserves text values and identifiers. No image upload or server inference.

- Browser-local screenshot redaction: paste/upload an image, cover selected regions with opaque rectangles using a pointer or pixel coordinates, and export a flattened PNG. Manual review remains required.
- Browser-local CSV/XLSX comparison by a unique row key: inspect added, removed and changed values, then export a safe CSV or exact JSON report. Compare stored values/formula text without numeric coercion or formula execution.

- Selected-week cron previews: inspect seven calendar days in the schedule timezone, including daylight-saving transitions. Show every occurrence with dates/UTC offsets, explicit empty weeks and complete copy/download exports; dense weeks display in batches.

- Browser-local cron explainer with separate schedule/display timezones, plain-language five-field interpretation, the next five runs with UTC offsets, and copy/text download. Explicit DST-preview policy; no AI or job installation.

- General public hostname page reading with bare-hostname HTTPS defaults, bounded DNS and redirect validation, strictly-public Cloudflare routing, UTF-8/size/time limits and distinct safe failure messages.

- Descriptive examples and expected outcomes across all seven tools, safe selected JSON record samples, and compact meeting fields with optional names collapsed.

- Outcome-first utility workflows, literal-header CSV grouping, uploads, readable entity/graph editing, one-action webpage questions and compact desktop/mobile forms.

- UtilityPot family identity, centered README resources, overview, Light/Dark/Auto shell, compact navigation and versioned social assets.

- Seven reviewed Jev-assisted utilities: nested CSV/JSON conversions, spreadsheet dates, meeting times, custom entities, Mermaid flowcharts and source-backed webpage questions.
- Protected server-side inference and public-page reading, with manual local alternatives.
- Main-branch Cloudflare deployment and version/changelog-gated, checksummed website release artifacts.

### Fixed

- Refresh compatible Astro/Wrangler dependency graphs to remove the reviewed URI, HTTP-client, development-server and validation advisories. Verify embedded tooling dependencies as well as the lockfile, and reject moderate-or-higher npm audit findings before CI builds.

- Make low-confidence OCR cells visibly distinct with text-labelled review cues and keyboard navigation. Lead with the extracted table and primary spreadsheet copy action.
- Group spreadsheet differences by row identity on narrow result panels, keep labelled Before/After values together, and default to changes while retaining all-row views and complete unchanged exports. Keep each row’s field changes together across bounded pages.
- Prioritize the redaction preview and PNG download before advanced coordinate controls on mobile, and open exact-coordinate settings before keyboard focus. Raster export, metadata stripping and stale-download guards remain unchanged.

- Compact selected meeting ranges with a shared date and explicit UTC offsets, retain rollover/DST disambiguation and shorten the option picker. Recognize Kolkata as a reviewed timezone alias. Add overflow-aware grouped-CSV scroll guidance and explicit cron export labels without changing calendar/report exports.

- Use singular wording for one OCR review flag and neutral placeholders for unchanged spreadsheet report entries, without changing comparison data or exports.

- Derive the homepage tool count from the registry and include all eleven utilities with their processing boundaries in agent discovery.

- Preserve XLSX CDATA and SpreadsheetML escaped string values, decode literal escape sequences only once, and distinguish omitted cells from explicit blanks without inventing changes when later cells disappear.

- Improve result presentation across the converters, date review, meeting finder, entity extraction and flowchart tools: reveal fully rendered previews, make export formats explicit, promote SVG/calendar downloads, preserve readable theme-aware diagram inspection (including theme changes during initial rendering), and clarify grouped/date/entity results on narrow screens. Computations, source spans and data exports remain unchanged.

- Distinguish source-backed answers with a dedicated result panel, a restrained accented answer surface and immediately adjacent copy/download actions. Keep question/source context secondary, preserve action controls across edits and reveal the completed result only after loading content is removed. Source wording, citations, exports and inference are unchanged.

- Restore WCAG AA contrast for related-tool links in Light, Dark and Auto themes, include the cron explainer in the sitemap, and enforce guide/sitemap parity with the tool registry.

- Refresh UtilityPot README and social artwork to show all five browser-local and three AI-assisted tools.

- Put tool-specific issue reports beside result exports and error messages across all eight utilities. Remove the detached top-of-tool feedback button and duplicate page-level prompt; retain one generic site-feedback link in the footer. Reports contain only static tool/page context, and passive input validation does not move the viewport away from the editor.

- Compact cron results with one UTC offset per time, concise schedule comparisons that retain date rollover, header-level exports and collapsed interpretation details. Scheduling and full text exports are unchanged.

- Present complete exact source spans in conditioned entity-end choices instead of isolated tokens, preserving source bounds, review and the two-stage question budget.
- Parse real HTML charset declarations instead of raw tag-like text, and use the hosted Worker’s supported manual redirect mode for DNS requests without following resolver redirects.

- Confirm sample replacement before changing any input or pending work; cancel preserves the current state. Accepted replacements invalidate stale responses and clear selected files. Meeting samples use the browser’s current local date, and approval samples retain their described branches.

- Compose entity-start probability distributions jointly under strict source order, preserving absence decisions and rejecting impossible support. This fixes repeated-name 503s from duplicate independent start choices without extra provider calls.

- Preserve CSV entered before the tool initializes, reset stale JSON recovery guidance, and match array-policy errors to visible choices.
- Present readable mobile date records and compact meeting choices with date/DST disambiguation.

- Extract repeated entity mentions with conditioned source boundaries instead of independent, overlapping endpoints.
- Accept listed city names for meetings, show local-time comparisons and export the selected calendar slot.
- Reveal off-screen completed answers, offer explicit single-object CSV conversion, explain nested-array policies and reject wholly empty date input.
- Replace parser-level empty-input messages with actionable guidance and distinguish local tools from AI actions.

- Branching diagrams ignore inapplicable false-branch judgments on non-decision steps instead of rejecting an otherwise valid reviewed graph.

- Public-page extraction preserves inline text, prefers semantic main content and returns a disclosed character/paragraph-bounded context that the QA input accepts.

- Reject disjoint availability windows rather than inventing availability across their gaps; keep allowed and excluded time candidates separate.
