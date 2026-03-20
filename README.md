# X Pro (TweetDeck) Dim Theme & Filter

A custom CSS theme and Userscript for X Pro (TweetDeck) to restore the classic "Dim" aesthetic and filter out unwanted content.

## Features
- **Classic Dim Aesthetic**: Custom CSS to match the old TweetDeck dark grey theme.
- **Content Filtering**: Automatically removes "Promoted" and "Pinned" posts.
- **Improved UI**: Cleaner borders, better scrollbars, and suppressed hover highlights.

## Components
- `x-pro-stylus-theme.css`: Stylus theme for visual overrides.
- `x-pro-promoted-remover.user.js`: Userscript (Violentmonkey/Tampermonkey) for DOM-level removal of promoted and pinned posts.

## Installation
1. Install a CSS manager like [Stylus](https://add0n.com/stylus.html) and import `x-pro-stylus-theme.css`.
2. Install a Userscript manager like [Violentmonkey](https://violentmonkey.github.io/) and add `x-pro-promoted-remover.user.js`.
