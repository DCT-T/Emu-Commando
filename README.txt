EMU COMMANDO — SINGLE-PAGE WEBSITE

Files
- index.html: page content and manually editable video titles/notes
- style.css: layout, responsive styling, light and dark colour themes
- script.js: theme toggle and current footer year
- assets/: supplied sunset photographs used in the hero background

ADD YOUR UNLISTED YOUTUBE VIDEOS
1. Open the unlisted YouTube video.
2. Copy its video ID from the URL. For https://www.youtube.com/watch?v=AbCdEf12345, the ID is AbCdEf12345.
3. In index.html, replace VIDEO_ID_1, VIDEO_ID_2, and VIDEO_ID_3 in the iframe src values.
4. Change each card's <h3> title and <p> note manually in index.html.
5. To add another video, duplicate one complete <article class="video-card"> ... </article> block.

COLOUR PALETTE
- Sunset yellow: #FCE300
- Warm amber: #F29A38
- Sunset orange: #E87527
- Accent red: #EF3340
- Light background: #FFF8E8
- Light text: #17130F
- Dark background: #17191B
- Dark surface: #26282A
- Dark text: #F7F4EF

Run locally
Open index.html in a browser. For best results, use VS Code with the Live Server extension.
