#!/bin/sh
# Shows which of the CI variables the container got, by length only.
echo "CI variables: url ${#CI_URL}, token ${#CI_TOKEN}, proxy ${#CI_PROXY}, run ${#CI_RUN}"
date >> README.md
