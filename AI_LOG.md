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
