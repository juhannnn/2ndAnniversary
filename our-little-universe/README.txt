OUR LITTLE UNIVERSE — ANNIVERSARY WEBSITE
==========================================

HOW TO OPEN
1. Extract the ZIP file.
2. Open the "our-little-universe" folder.
3. Double-click index.html. It should open in your browser.

HOW TO ADD YOUR PHOTOS
1. Put your photos inside assets/photos/.
2. Open index.html in a text editor (Notepad or VS Code).
3. Find each block that looks like:
   <div class="photo-placeholder"><span>photo 01</span></div>
4. Replace it with an image tag, for example:
   <img class="memory-photo" src="assets/photos/our-first-date.jpg" alt="Our first date">
5. To make the image fit nicely, add this to style.css:
   .memory-photo { width:100%; height:220px; object-fit:cover; display:block; }

HOW TO ADD YOUR SONG
1. Add an MP3 file you are allowed to use to assets/music/.
2. Name it exactly: our-song.mp3
3. The player is already connected to that filename.
4. Edit the song title and artist text in index.html.

HOW TO PERSONALIZE THE STORY AND LETTER
- Open index.html in a text editor.
- Search for the sample timeline captions, reasons, and anniversary letter.
- Replace the sample wording with your real memories and your own message.
- You can add more timeline entries by copying one <article class="timeline-item">...</article> block.
- You can add more reasons by copying one <div class="reason-card">...</div> block.

COUNTDOWN
The countdown targets January 1, 2027 at midnight using the visitor's local device time.
After that date, it changes to a Happy Anniversary message.

IMPORTANT
This is a starter template. Replace all sample text and placeholders before sharing.
The website works locally without installing anything. To publish it online later,
you can use GitHub Pages or Netlify.
