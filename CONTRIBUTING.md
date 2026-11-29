# How changes are made

Nobody commits straight to `main`. Every change, however small, goes through a pull request.

## Steps

1. Update your copy: `git checkout main` then `git pull`.
2. Create a branch named for the change, for example `fix/menu-spacing`, `feat/volunteer-page`, `docs/readme` or `chore/ci`.
3. Make the change. Keep each pull request about one thing.
4. Run `npm test`.
5. Preview it with `npm start`, then open <http://localhost:8000>.
6. Commit with a short message that says what changed, using a prefix: `feat:`, `fix:`, `docs:`, `style:`, `test:` or `chore:`.
7. Push the branch and open a pull request. Fill in the template.
8. When **Site checks** is green and you have reviewed the changes, use **Squash and merge**.

Merging to `main` publishes the website automatically. The checks run again first, and nothing is published if they fail.

## Rules the checks enforce

- Every page keeps the design preview label and stays out of search results.
- Payments and forms stay switched off.
- No phone numbers, dial codes or unexpected email addresses.
- Only reviewed photographs are published. A new one must be added to the approved list in `tests/safety.test.mjs`, so the reviewer sees it.
- The transaction data holds codes only, never names, and its totals cannot change by accident.
- Links and local files must exist, and every page must render without broken text.
- No em dashes, and no co-author lines in commit messages.

The checks catch common mistakes. They do not replace looking carefully at the change, especially photographs and wording about people.

## Undoing a release

Open the merged pull request, choose **Revert**, then merge the revert pull request. The site is republished automatically.
