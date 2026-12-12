Limelight Soundtrack — auto-link folder
======================================

Drop audio files here (mp3, wav, m4a, ogg, etc.) using their EXACT
filename as shown in the Soundtrack widget. If you load
"Twenty One Pilots - Stressed Out (Lyrics).mp3" into a track once
and then drop a file with that name into this folder, the soundtrack
will auto-attach it on every page load — even on a fresh browser
with an empty IndexedDB.

How Limelight finds your audio (in priority order):

  1. IndexedDB — files picked through the "Load audio…" button are
     stashed here automatically and survive reloads on the same
     browser. This is the normal path.
  2. /audio/<filename> — this folder. Filename must match exactly,
     including spaces and parentheses. Used as a fallback when (1)
     is empty (e.g. fresh browser, cleared storage, or audio loaded
     before this feature existed).
  3. "Load audio…" button + drag-and-drop on the empty waveform —
     manual escape hatch when (1) and (2) both come up empty.

If you deploy Limelight to a static host, anything in /public/audio
will be served under the same root path (/audio/...) — so the same
filenames keep working.
