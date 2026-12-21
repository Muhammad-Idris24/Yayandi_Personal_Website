# Social sharing card

`card.html` is the design source for the 1200 × 630 image that LinkedIn, WhatsApp, X and other
platforms show when a page from yayandi.com is shared. The finished image lives at
`public/images/social-card.jpg`. Its address, size and description are set once, in
`defaultSocialImage` in `lib/seo/metadata.ts`, and every page uses it (an article with a featured
image uses that image instead).

## Regenerating it

Do this after changing the name, roles, introduction or portrait.

1. Edit the text in `card.html` (it reads the portrait from `public/images/portrait.jpg` and the
   font from `app/fonts/`).
2. From the project folder, take a screenshot with Chrome:

   ```bash
   chrome --headless --hide-scrollbars --window-size=1200,630 \
     --screenshot=card.png scripts/social-card/card.html
   ```

   On Windows, replace `chrome` with the full path to `chrome.exe`. Alternatively, open `card.html`
   in Chrome, set the device toolbar to 1200 × 630 and use "Capture screenshot".

3. Convert `card.png` to JPEG (under about 300 KB so WhatsApp shows it reliably) and save it over
   `public/images/social-card.jpg`.
4. If the wording changed, update `alt` in `defaultSocialImage` (`lib/seo/metadata.ts`), then rebuild.

Platforms cache sharing images. After deploying a new card, refresh LinkedIn's copy with its Post
Inspector; WhatsApp and X update on their own schedule.
