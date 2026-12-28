## Getting a pull request reviewed

<!-- krelbot instructions -->

`krelbot` reviews pull requests in this repository, and nothing merges into the default branch without its approval. It reviews only when it is requested. A push does not start a review.

1. **Run the tests,** push, and open the pull request.
2. **Request `krelbot` and wait.** Use this for the first review and for every later one. It usually takes 2 to 5 minutes, so run it in the background:

   ```sh
   pr=NUMBER
   reviews() { gh api "repos/{owner}/{repo}/pulls/$pr/reviews?per_page=100" --jq "[.[] | select(.user.login == \"krelbot\")] | $1"; }
   before=$(reviews length)
   gh api --silent -X POST "repos/{owner}/{repo}/pulls/$pr/requested_reviewers" -f 'reviewers[]=krelbot'
   for i in $(seq 40); do sleep 30; [ "$(reviews length)" = "$before" ] || break; done
   reviews 'last | .state, .body'
   gh api "repos/{owner}/{repo}/pulls/$pr/comments?per_page=100" --jq '.[] | select(.user.login == "krelbot") | "\(.path):\(.line) \(.body)"'
   ```

3. **Act on the answer:**
   - **`APPROVED`:** krelbot found nothing that has to change. It may still list minor problems. Fixing one means another push, which clears the approval, so request `krelbot` again afterwards.
   - **`CHANGES_REQUESTED`:** fix each blocking problem, then go back to step 2. Krelbot does not read replies to its comments.
   - **`COMMENTED`:** not a verdict. The review says why, and what to do. If the pull request targets another branch, there is nothing to fix: request `krelbot` again once it targets the default branch.
   - **No new review after 20 minutes:** look at the "Krelbot review" run under the repository's Actions. A pull request with merge conflicts gets no review until they are resolved.
4. **Stop and ask the owner** when:
   - krelbot has reviewed five times without approving
   - you are sure that a blocking problem is not one
   - krelbot has approved, but GitHub still blocks the pull request because it needs a code owner's review
   - krelbot could not review, twice in a row

Do not merge without krelbot's approval, dismiss its reviews, or change the repository's rules to get around it.
