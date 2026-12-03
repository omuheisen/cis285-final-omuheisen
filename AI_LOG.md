# AI Log

## Prompt

> Inspect the existing Spliit repository on branch feature/omuheisen-final.
>
> Create the following files:
>
> 1. design/final/architecture.puml — A PlantUML component diagram showing the existing browser, Next.js pages, React components, tRPC API, shared logic, Prisma, and PostgreSQL.
>
> 2. design/final/data-model.puml — A PlantUML class diagram based on prisma/schema.prisma, including all existing models, fields, types, enums, relationships, and multiplicities.
>
> 3. docs/final/feature-plan.md — Complete Section 1: Existing System. Explain both diagrams and trace an add-expense request from the React form through validation and tRPC to the database, referencing actual source files.
>
> 4. AI_LOG.md — Record this prompt and summarize the work performed.
>
> Verify that all diagrams and explanations accurately reflect the existing source code. Check the generated files for accuracy and completeness.
>
> Do not implement the F3 Monthly Budget feature yet.
>
> Do not modify application source code, .devcontainer, or existing Prisma migrations.
>
> Do not commit or push anything.
>
> When finished, summarize the files created and any issues encountered.

## Work performed

- Confirmed the checkout was on `feature/omuheisen-final`.
- Traced the existing Next.js, React, tRPC, shared logic, Prisma, and PostgreSQL dependencies and documented them in the architecture diagram.
- Built the class diagram from the Prisma schema, including model fields, enum members, defaults, indexes, and relationship multiplicities.
- Wrote Section 1 with both diagram explanations and a source-linked trace of the add-expense flow.
- Verified all 8 models, 68 fields, 3 enums, and 9 associations against the schema, and checked that all 33 documentation link references resolve locally. Prisma validation and Markdown formatting checks passed. The diagrams were reviewed as source because PlantUML and Java were unavailable.

## PlantUML render verification

Installed OpenJDK 21.0.13.1, PlantUML 1.2020.2, and Graphviz 2.42.4 as Debian system packages in the current Codespace. The installation required no repository configuration changes.

- `plantuml -testdot` confirmed Graphviz was available and could generate output.
- `plantuml -checkonly design/final/architecture.puml design/final/data-model.puml` passed for both diagrams.
- `plantuml -failfast2 -tsvg -o /tmp/spliit-plantuml.YLYbDZ design/final/architecture.puml design/final/data-model.puml` rendered both diagrams. The SVGs parsed successfully and contained expected diagram labels, including the class diagram's date default, autoincrement default, and sorted index.
- `architecture.svg` rendered at 2246 × 566 pixels. `data-model.svg` rendered at 1926 × 1205 pixels. Both outputs are in the temporary directory.

## Part B prompt

> Complete Part B of my CIS 285 final project using feature F3 — Monthly Budget.
>
> The required behavior is to set one monthly budget amount for a group and display the current month's spending against the budget on the Stats page, highlighted when spending exceeds the budget.
>
> Update docs/final/feature-plan.md while preserving the existing Section 1.
>
> Include:
>
> ## 2. Existing code I will change
>
> Identify the actual source files that will need changes and explain what each does.
>
> ## 3. Requirements
>
> - FR-01: Set and update a group's monthly budget.
> - FR-02: Reject invalid budget amounts through server-side validation.
> - FR-03: Display the current month's spending against the budget.
> - FR-04: Highlight when spending exceeds the budget.
> - Include Given/When/Then acceptance criteria for each requirement.
> - NFR-01: Existing functionality must continue working.
> - Define what is out of scope.
>
> ## 4. Design
>
> - Database field, type, and proposed migration name.
> - tRPC procedures and Zod input validation.
> - Stats page UI design with a simple sketch.
> - Explain currency handling, monthly date boundaries, and exclusion of reimbursements from spending.
>
> Create design/final/sequence.puml showing the UI, tRPC, Prisma, and database interactions. Verify that it renders successfully.
>
> Keep the feature plan approximately 2–3 pages. Review it for accuracy and completeness. Record the prompt and review findings in AI_LOG.md.
>
> Do not implement the feature yet. Do not modify application source code, .devcontainer, or existing migrations. Do not commit or push anything.

## Part B review

- Appended Sections 2–4 and confirmed Section 1 is byte-for-byte identical. The combined Markdown plan is about 1,350 words. Its page count depends on the print layout.
- Verified that all 43 relative link references resolve and that FR-01 through FR-04 and NFR-01 have Given/When/Then criteria. Checked that the design covers storage, validation, spending, warning states, and scope.
- Confirmed that the Stats overview already retrieves unfiltered group expenses, the spending helper excludes reimbursements, dates are stored as date-only values, and existing expense mutations invalidate Stats. The design uses a dedicated Stats mutation so saving the budget only updates that field.
- Ran `plantuml -checkonly design/final/sequence.puml` and rendered it with `plantuml -failfast2 -tsvg`. Verified the SVG parses and includes the UI, tRPC, Prisma, PostgreSQL, and validation-error labels. The 1374 × 1225 pixel render is at `/tmp/spliit-sequence.Nj5UOS/sequence.svg`.
- Part B adds only planning and diagram changes. Application source, .devcontainer, and existing migrations were untouched. Nothing was committed or pushed.

## F3 implementation prompt

> You are working in a GitHub Codespace on my copy of Spliit (Next.js, TypeScript, tRPC, Prisma, PostgreSQL), on the current branch feature/omuheisen-final.
>
> Do not create branches. Do not commit or push.
>
> Read docs/final/feature-plan.md and inspect the files it lists.
>
> Implement F3 — Monthly Budget exactly as planned:
>
> - Allow users to set and update one monthly budget amount per group.
> - Display the current month's spending against the budget on the Stats page.
> - Highlight spending when it exceeds the budget.
> - Exclude reimbursements from monthly spending.
> - Follow the existing currency handling and date boundary conventions documented in the plan.
> - Follow existing patterns: tRPC procedures in src/trpc/routers, Zod validation, shadcn/ui components, and UI text in messages/en-US.json.
> - Update prisma/schema.prisma and create the new database migration using npx prisma migrate dev --name with the migration name specified in the plan.
> - Validate budget input on the server.
> - Never edit existing migrations or modify .devcontainer/.
> - Write at least 3 new Jest unit tests (*.test.ts next to the code), including valid budgets, invalid budgets, and spending exceeding the budget.
> - Add an idempotent seed:demo script in package.json that creates a demo group with ID final-demo, three participants, a monthly budget, and current-month expenses that demonstrate the feature.
> - Ensure the demo group will be available automatically when the professor creates a fresh Codespace on main, without modifying .devcontainer/.
>
> Run npm test and npm run check-types. Fix any problems caused by your changes.
>
> Verify that the existing functionality still works. Do not claim any test passed unless you actually ran it.
>
> Add a Test results table to docs/final/feature-plan.md listing each requirement, testing method, and actual pass/fail status. Mark any unperformed tests as pending.
>
> Update AI_LOG.md with this prompt, implementation details, issues encountered, and actual verification results.
>
> Finally, summarize all changes, test results, and files that need to be committed.
>
> Do not commit, push, or merge anything yet.

## F3 implementation

- Added the nullable `Group.monthlyBudgetMinor` field using `npx prisma migrate dev --name add_group_monthly_budget`. Prisma generated and applied migration `20261203011744_add_group_monthly_budget`, then the client was regenerated. Restored Prisma's incidental formatting change to the existing migration lockfile.
- Added a group-scoped tRPC mutation with strict Zod validation in minor units. It writes only the budget and maps a missing group to `NOT_FOUND`. The Stats overview reuses its group expenses to calculate spending for the current UTC calendar month and skips reimbursements.
- Added a Stats card and editor using shadcn/ui and English message keys. The card formats the comparison in the group currency, validates input precision, shows a text and color warning only above the budget, and refreshes the comparison after saving.
- Added `npm run seed:demo`. A transaction upserts the reserved group, three participants, and three current-month expenses using stable IDs. The USD demo spends $620 against its $500 budget and has one $80 reimbursement. The existing Codespace post-create script discovers the npm entry point and invokes it after migrations. Automatic provisioning on `main` will take effect once these changes land there.
- The direct tRPC Jest test initially hit an alias-resolution error in the mock and then hit Jest's ESM loader on SuperJSON. Switched the mock to a relative path and stubbed SuperJSON registration, which the in-process caller does not use for serialization. Chromium needed its system libraries, and the existing dev server held Next.js's lock. Installed Chromium dependencies in the Codespace and ran browser verification with a temporary app copy and separate database.

### F3 verification results

- `npm test` passed all 548 tests in 46 suites across the Los Angeles and Auckland Jest projects. The added cases cover valid and invalid amounts, unknown groups, UTC month boundaries, reimbursement exclusion, empty spending, the warning threshold, the unset state, and JPY input precision. `npm run check-types` passed.
- Live tRPC calls against PostgreSQL passed the initial budget save, budget update, invalid-input rejection with the prior budget retained, and missing-group handling. Existing group creation, expense creation/editing/deletion, date-filtered totals, and the category and month drilldowns also passed.
- Chromium assertions passed for the demo comparison, visible warning with its warning style, independence from the date filter, budget update and reload, USD precision validation, and the equal and below-budget states. Chromium crashed during navigation to the new JPY group. A separate JPY browser attempt timed out during page hydration, so JPY precision was verified in the rendered Jest test. The separate existing Playwright regression run reported four navigation timeouts or page crashes and left five cases unrun.
- `npx prisma migrate status` reported the development database up to date. On an empty PostgreSQL database, `npm run postinstall` applied all 29 migrations. Running `npm run seed:demo` twice produced exactly one demo group with three participants, three expenses, a 50,000-minor-unit budget, and 62,000 minor units of qualifying spending. Provisioning a new Codespace on `main` is pending until the changes land there.
- Verified that the branch is still `feature/omuheisen-final` and the existing migration files and `.devcontainer/` have no changes. Nothing was staged, committed, pushed, or merged.

## F3 final verification

- Reran `npm test`. All 46 suites and 548 individual tests passed, with zero failures. The implementation added 19 cases (12 procedure, 5 card, and 2 spending cases), producing 38 additional executions across the two Jest time-zone projects. `npm run check-types` exited 0.
- Reran `npx prisma migrate status`. The development database was up to date with all 29 migrations, including `20261203011744_add_group_monthly_budget`.
- Ran `npm run seed:demo` twice against the isolated database and checked the rows after each run. The participant and expense IDs were identical, with three participants, three current-month expenses, a $500 budget, and $620 in spending after excluding the reimbursement.
- Confirmed the existing post-create script runs the demo seed after migrations and client generation. End-to-end provisioning of a fresh GitHub Codespace on `main` remains pending until the changes land there.
- The app process already running on port 3000 served the demo routes but returned a null budget even though the development database held the seeded value. Restart a dev server that was running before the Prisma change before testing the card. The previous Playwright navigation failures and unrun regression cases remain recorded in the test results table.
- Confirmed no tracked changes under `.devcontainer/` or the existing migrations. The new migration and implementation remain unstaged on `feature/omuheisen-final`.
- A fresh app process against the isolated seeded database served `/groups/final-demo` and `/groups/final-demo/stats` with HTTP 200 and the demo group name. The Stats API returned the current UTC month, 62,000 minor units of spending, and the 50,000-minor-unit budget.

## F3 Codespace save failure

- Reproduced the reported save failure on port 3000. The live tRPC response was `INTERNAL_SERVER_ERROR`; Prisma rejected `prisma.group.update()` with `Unknown argument monthlyBudgetMinor`. The running development server was using the pre-migration Prisma Client schema, which also explained why the Stats read returned a blank budget.
- Verified Prisma migration status reported all 29 migrations applied. Regenerated Prisma Client 7.10.0 and used a new client process to read the existing `final-demo` row, which already contained `monthlyBudgetMinor = 50000`. The database connection and mutation code required no changes.
- Restarted the Codespace development server on the same port. The server logged HTTP 200 for the $500 save and for a new Stats read, which returned $620 in spending and the saved $500 budget. Six invalid tRPC requests returned HTTP 400 and preserved the budget.
- After the restart, `npm test` passed all 548 tests in 46 suites, and `npm run check-types` exited 0. The development server was left running on port 3000.
- Chromium on the restarted port 3000 showed the initial $500.00 seeded value, saved $700 and then $500, and showed the persisted $500 budget and highlighted $120.00 overage after reload. Entering `500.001` showed an inline validation error. The demo was left at $500.

## F3 manual verification in Safari

Omar Muheisen reported these results after testing the Stats page at `/groups/final-demo`.

- $620.00 in monthly spending against a $500.00 budget displayed a red $120.00 over-budget warning.
- Saving a $700.00 budget succeeded and removed the warning.
- Entering $0 showed a validation error and preserved the saved $700.00 budget.
- Restoring $500.00 succeeded, and the $120.00 warning returned after refreshing.
- The $80.00 reimbursement was excluded from monthly spending.

Added the Safari results to the feature plan and prepended the final project guide to the README. Verified that the existing Codespace post-create script recognizes `seed:demo` and calls it after the npm lifecycle applies migrations and generates Prisma Client. Fresh Codespace provisioning on `main` and the incomplete Playwright regression cases retain their previous statuses. The original README text and LICENSE were preserved.

Replayed the unchanged post-create seed guard with `pipefail` against the isolated PostgreSQL database. Both discovery commands exited 0 and the seed ran successfully. npm printed a diagnostic-log notice during script discovery, and the guard still proceeded to the seed.

## Final project pull request

Pull request #1 was created from `feature/omuheisen-final` into `main`. Before the documentation follow-up, GitHub reported that the CI check passed for commit `8aae57194fd1166ad9a7a59859fc5882694fdf6c` and that the pull request was mergeable with no conflicts. [Pull request #1](https://github.com/omuheisen/cis285-final-omuheisen/pull/1)

## Fresh Codespace verification on main

After pull request #1 was merged, Omar Muheisen manually tested F3 in a newly created Codespace named **jubilant potato** on `main`. The initial blank browser page was resolved and the application loaded successfully.

- The seeded demo showed $620 spent against a $500 budget, with a red $120 over-budget warning.
- Saving a $700 budget removed the warning.
- Restoring the $500 budget brought back the $120 warning.

The fresh Codespace check passed. The earlier Playwright regression results remain four failed cases and five unrun cases.
