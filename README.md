# Dark Mode for Google Chat in Gmail

A lightweight Manifest V3 Chrome extension that applies a clean dark theme to the embedded Google Chat conversation pane inside `mail.google.com`.

## Why This Exists

When you enable Gmail's built-in **Dark** theme, Gmail darkens its top navigation bar, sidebar, and inbox—but leaves the embedded Google Chat conversation frame bright white and ignores the appearance settings from `chat.google.com`.

This extension detects the embedded Chat conversation iframe and converts its bright surfaces to a matching dark charcoal palette while keeping Gmail's native dark sidebar, user avatars, emojis, and shared media intact.

## Before & After

| Before (Default Gmail Dark Theme) | After (With Extension Enabled) |
| :---: | :---: |
| ![Before](images/before.jpg) | ![After](images/after.jpg) |

## Features

- **Targeted Frame Isolation:** Applies styling exclusively to the wide conversation iframe (`https://chat.google.com/*`) so Gmail's already-dark left navigation sidebar stays untouched.
- **Media & Avatar Preservation:** Re-inverts profile photos, shared screenshots, videos, and emojis so images render in their natural colors.
- **Zero Data Collection:** Runs 100% locally in your browser with no external network requests, tracking, or analytics.
- **Lightweight Manifest V3:** Uses a minimal content script and CSS stylesheet with negligible memory overhead.

## Installation (Manual / Developer Mode)

1. Download or clone this repository:
   ```bash
   git clone [https://github.com/](https://github.com/)<your-username>/gmail-chat-dark-mode.git

## Installation Via Chrome Store - Free, no tracking same source code as here, 100% local css.

1. Head over to the Google Chrome Store and search "gmail-chat-dark-mode"
