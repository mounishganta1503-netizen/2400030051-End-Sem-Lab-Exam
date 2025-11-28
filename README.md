# Profile Picture Upload (Local Storage)

This is a small web page that allows a user to upload a profile image, preview it immediately, and save it in the browser's Local Storage so it persists after page refresh. The user can change or remove the image at any time.

## Features
- Choose an image from your device
- Immediately preview the selected image
- Image is stored in Local Storage under the key `profileImage` and stays after refresh
- Remove saved image with the "Remove Image" button
- Drag & drop images onto the preview area to upload (optional)

## Files
- `index.html` — The main HTML page
- `styles.css` — Styles for layout and components
- `script.js` — JS logic for handling the file input, preview, localStorage

## Usage
Open `index.html` in a browser and do one of the following:

- Click "Choose Image" and select an image file (PNG/JPEG/GIF etc.)
- Or drag an image file onto the preview box to upload
- The selected image will be displayed in the preview and saved in Local Storage
- Use the "Remove Image" button to remove it from storage and reset the preview

## Notes & Troubleshooting
- If the image is large it may not fit into the Local Storage limits (5-10MB depending on the browser). If the save fails, you will get an alert and a failure message in the console.
- This is a client-only project (no server). Local Storage keeps the data for your browser on your device only.
- Works in modern browsers (Chrome, Edge, Firefox, Safari). If Local Storage is disabled by privacy settings or disabled by a policy, saving will fail.

## Development
No build tools required. You can serve the file using a static server or open it directly in your browser. To serve via simple HTTP server in Node.js (if you have it):

```powershell
# Use the built-in Python HTTP server (Windows with Python installed)
python -m http.server 8080
# Or use a Node static file server like http-server (install via npm first)
npx http-server -p 8080
```

Then navigate to http://localhost:8080 in your browser.

---

If you'd like, I can also add a small demo or a fallback if Local Storage isn't available. Let me know if you want additional features such as cropping, background removal, or upload to a server.