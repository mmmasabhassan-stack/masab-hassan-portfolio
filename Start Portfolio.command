#!/bin/bash
# Double-click to start the portfolio dev server and open it in your browser.
cd "$(dirname "$0")"
(sleep 8 && open "http://localhost:3000") &
npm run dev
