# Add your pictures

Paths below are relative to the `digifly` folder in the downloadable ZIP (or `dist` in the hosted source project). Use lowercase filenames exactly. PNG is the default; other image formats work as well but when using JPG, WebP or GIF, remember to change the corresponding path in `js/content.js` too.

| Picture | Filename | Suggested size |
| --- | --- | --- |
| Home feature | assets/img/feature.png | 1000 × 300 or similar wide image |
| Ami portrait | assets/chars/ami.png | 256 × 256 |
| Ken portrait | assets/chars/kenta.jpg | 256 × 256 |
| Mono portrait | assets/chars/mono.jpg | 256 × 256 |
| Sora portrait | assets/chars/sora.jpg | 256 × 256 |
| The Lady portrait | assets/chars/rei.jpg | 256 × 256 |
| Hollow portrait | assets/chars/hollow.png | 256 × 256 |
| Eight stills/title cards | assets/gallery/01.png through 08.png | 960 × 720 |
| Three fanart pictures | assets/gallery/09.png through 11.png | Any reasonable ratio |

The complete image is set up via the css to be contained rather than force-cropped awkwardly, so as long as a properly sized image has been placed the image will adjust width and length accordingly. By proxy, the striped placeholder automatically disappears when a valid image loads. Sora’s clickable eye is overlaid at right:30%, top:38%; adjust `.portrait .eye` in the CSS to align it with actual artwork once that is placed in. On ROT, Ami’s image is replaced by the glyph and Mono leaves the frame. This works regardless of which picture is added. The sixth gallery item has a hover/focus distortion and the important story clue.

Keep exported images reasonably sized (ideally under 500 KB each). Back up your original artwork separately. Existing CSS supplies the starfield, scanlines, beveled buttons, badges and dividers, so images for those visual assets would ultiamtely be redundant and not needed anyways.
