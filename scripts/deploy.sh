#!/usr/bin/env bash
# A pretend deployment. It behaves like a real one, but sends nothing anywhere.

if [ -z "$DEPLOY_TOKEN" ]; then
  echo "ERROR: DEPLOY_TOKEN is missing. Cannot deploy."
  exit 1
fi

echo "Token found. Logging in..."
echo "Uploading the app..."
echo "Deployed successfully!"
