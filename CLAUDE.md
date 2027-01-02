## Getting a pull request reviewed

<!-- krelbot instructions -->

`krelbot` reviews pull requests in this repository, and nothing merges into the default branch without its approval. It reviews only when it is assigned. A push does not start a review. Do not start a review agent of your own as well, unless the owner asks for one.

krelbot does not replace the owner, who still reviews most pull requests and decides when to merge them.

1. **Run the tests,** push, and open the pull request.
2. **Assign `krelbot` and wait.** Use this for the first review and for every later one. It usually takes 2 to 5 minutes, so run it in the background. It needs a current version of `gh`:

   ```sh
   pr=NUMBER
   # Assigning does nothing while krelbot is still assigned, so remove it first.
   gh api --silent -X DELETE "repos/{owner}/{repo}/issues/$pr/assignees" -f 'assignees[]=krelbot'
   gh api --silent -X POST "repos/{owner}/{repo}/issues/$pr/assignees" -f 'assignees[]=krelbot'
   gh event listen --resource "$(gh pr view $pr --json url --jq .url)" --event com.github.pull_request.review.submitted.v1 --timeout 20m
   review=$(gh api "repos/{owner}/{repo}/pulls/$pr/reviews?per_page=100" --jq '[.[] | select(.user.login == "krelbot-reviews[bot]")] | last | .id')
   gh api "repos/{owner}/{repo}/pulls/$pr/reviews/$review" --jq '.commit_id, .state, .body'
   gh api "repos/{owner}/{repo}/pulls/$pr/comments?per_page=100" --jq ".[] | select(.pull_request_review_id == $review) | \"\(.path):\(.line) \(.body)\""
   ```

   If the review is not for your latest commit, it is an old one. Somebody else's review may have ended the wait, so listen again.

3. **Act on the answer:**
   - **`APPROVED`:** krelbot found nothing that has to change. It may still list minor problems. Fixing one means another push, which clears the approval, so assign `krelbot` again afterwards. Then tell the owner that the pull request is ready. Do not merge it yourself unless the owner has said that you may.
   - **`CHANGES_REQUESTED`:** fix each blocking problem, then go back to step 2. Krelbot does not read replies to its comments.
   - **`COMMENTED`:** not a verdict. The review says why, and what to do. If the pull request targets another branch, there is nothing to fix: assign `krelbot` again once it targets the default branch.
   - **No new review after 20 minutes:** look at the "Krelbot review" run under the repository's Actions. A pull request with merge conflicts gets no review until they are resolved.
4. **Stop and ask the owner** when:
   - krelbot has reviewed five times without approving
   - you are sure that a blocking problem is not one
   - krelbot has approved, but GitHub still blocks the pull request because it needs a code owner's review
   - krelbot could not review, twice in a row

Do not merge without krelbot's approval, dismiss its reviews, or change the repository's rules to get around it. Do not open a pull request with commits that `krelbot` wrote, from its fork or from any other branch: GitHub would not ask the owner to approve them.
