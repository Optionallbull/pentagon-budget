# Repository instructions

## Website publishing and deployment verification

- Website source belongs in GitHub; hosting defaults to Cloudflare. Reuse the existing repository, deployment and access controls.
- Do not use ChatGPT/OpenAI Sites unless the user explicitly requests that platform for the current task.
- For authorized website changes, commit and push the requested changes to the intended deployment branch. Do not force-push, include unrelated edits, or change the site's audience.
- Include .github/workflows/verify-cloudflare.yml in every new Cloudflare website repository. Use Optionallbull/business-field-guide's current workflow as a starting point, then adapt the branch, Cloudflare check name, static asset directory and server behavior.
- Check Cloudflare's GitHub integration result for the exact pushed commit through the GitHub API. Pending is not success; failed, missing and timed-out checks must be reported accurately.
- Verify the production URL over HTTP without browser automation by default. Set CLOUDFLARE_SITE_URL to the actual deployment URL; do not guess a workers.dev subdomain.
- For static sites, compare served file hashes against the deployed source. For server applications, check appropriate read-only routes and distinguish availability from source-content verification. Preserve authentication; never make private content public to pass a check.
- Distinguish pushed, Cloudflare-deployed, HTTP-verified and visually/behaviorally checked in reports. Do not claim a stronger result than the evidence supports.
- Perform only the requested work. No unrelated tests, builds, lint, formatting, browser automation or refactoring. The deployment verification workflow is explicitly authorized.
