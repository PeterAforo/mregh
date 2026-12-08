HOMEPAGE HERO FILM
==================

Put the construction + walkthrough film here as:

    hero-construction.mp4          (the film)
    hero-construction-poster.jpg   (first frame, shown while it loads)

The homepage detects the file automatically and scrubs it with the scroll.
Until it exists, the hero uses the photo sequence instead.

What the film should show (one continuous shot, 15-30 seconds):
  empty site -> foundations -> structure rising -> facade/glazing ->
  finished building with landscaping -> camera moves through the front door
  -> interior walkthrough (lobby / living space)

Prepare it for smooth scrolling (every frame a keyframe, no audio, ~1080p):

    ffmpeg -i input.mp4 -an -vf "scale=1920:-2" -c:v libx264 -preset slow -crf 23 -g 1 -pix_fmt yuv420p -movflags +faststart hero-construction.mp4
    ffmpeg -i hero-construction.mp4 -frames:v 1 -q:v 3 hero-construction-poster.jpg

Aim for under ~15 MB. For phones you can also make a 720p version.
