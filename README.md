Profile Card — HNG13 Frontend

Small static profile card example used for HNG13 frontend tasks. This repo contains a single HTML page with a profile card and separate CSS/JS assets.

Files

-  index.html — main page that renders the profile card. The card uses semantic HTML and includes required data-testids for automated tests.
-  styles.css — external stylesheet extracted from the original inline styles.
-  script.js — external script that updates the current time (in milliseconds) and provides small accessibility enhancements.

How to open

1. Open `index.html` in your browser. You can double-click the file in Explorer or use a dev server.

Optional: run a quick local server (PowerShell)

```pwsh
# from the project root
# if you have Python installed (recommended)
python -m http.server 8000
# or, if you have Node.js installed, install http-server once:
# npm install -g http-server
# then run:
http-server -p 8000
```

Open http://localhost:8000 in your browser.

Troubleshooting

-  If the time does not update, ensure `script.js` is loaded (open DevTools Network tab). The script is referenced with `defer` so it should execute after parsing.
-  If assets don't load when using a file:// URL, run a local server as shown above.
