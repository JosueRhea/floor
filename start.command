#!/bin/zsh -li
cd "${0:A:h}"
(sleep 1.5; open "$(node -e 'const k=require("fs").readFileSync("data/key","utf8").trim();console.log("http://localhost:4321/?k="+k)')") &
exec env PORT=4321 node server.js
