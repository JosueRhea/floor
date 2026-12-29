# Photo floor plan

Upload photos of a room, and Claude draws a floor plan with estimated measurements in 2D and 3D, including doors, windows and furniture.

## Run it

Needs [Node.js](https://nodejs.org) and [Claude Code](https://claude.com/claude-code), signed in. There are no packages to install. The page loads three.js and a few other libraries from the internet.

- **Mac:** double-click `start.command`.
- **Terminal:** run `npm start` and open the link it prints.

To add photos from a phone, scan the QR code on the page. The phone must be on the same Wi-Fi.

## Measurements

Sizes are estimated from the photos. Measure one wall with a tape and type in its real length to rescale the whole plan. Plans export as SVG, STL and CSV.

## Settings

| Variable | Default | Use |
|---|---|---|
| `PORT` | `4321` | Port for the local server |
| `CLAUDE_MODEL` | `opus` | Claude model that reads the photos |

## Your data

Photos, plans and the access key are stored in `data/`, which git ignores. Anyone with the full link, including its key, can open your plans while on your network. Photos are sent to Claude when you draw a plan.

## Files

- `server.js`: local server, storage, live sync and calls to Claude
- `site/index.html`: the page, 2D and 3D views, editing and exports
- `site/items.js`: 3D furniture and floor textures
- `site/local.js`: connects the page to the local server
