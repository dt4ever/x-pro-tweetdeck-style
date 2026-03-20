// ==UserScript==
// @name        X Pro Promoted Post Remover
// @namespace   Violentmonkey Scripts
// @match       https://pro.x.com/*
// @match       https://x.com/*
// @grant       none
// @version     1.0
// @author      Antigravity
// @description Removes "Promoted" posts from X and X Pro (TweetDeck)
// ==/UserScript==

(function() {
  'use strict';

  /**
   * Removes articles that contain the "Promoted" label.
   */
  function removePosts() {
    const tweets = document.querySelectorAll('article[data-testid="tweet"]');
    
    tweets.forEach(tweet => {
      // Check for the "Promoted" or "Pinned" text label
      // X Pro/TweetDeck often uses a span with "Promoted" text
      // Pinned posts have "Pinned" text in a div with data-testid="socialContext"
      const spans = tweet.querySelectorAll('span, div[data-testid="socialContext"]');
      let shouldRemove = false;
      
      for (const el of spans) {
        if (el.textContent === 'Promoted' || el.textContent === 'Pinned') {
          shouldRemove = true;
          break;
        }
      }

      if (shouldRemove) {
        console.log('[X Pro Remover] Removing post: ' + (shouldRemove ? 'Promoted/Pinned' : ''));
        tweet.remove();
      }
    });
  }

  // Run immediately
  removePosts();

  // Use MutationObserver for dynamic content (scrolling/loading)
  const observer = new MutationObserver((mutations) => {
    let shouldCheck = false;
    for (const mutation of mutations) {
      if (mutation.addedNodes.length > 0) {
        shouldCheck = true;
        break;
      }
    }
    if (shouldCheck) {
      removePosts();
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

})();
