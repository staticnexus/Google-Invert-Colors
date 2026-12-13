# Invert Colors Chrome Extension

A lightweight Chrome extension that automatically inverts all colors on every webpage you visit. This is useful for reducing eye strain, simulating dark mode on sites that don't support it, or just for fun experiments.

## Features

- **Global Color Inversion**: Uses CSS filters to invert colors across the entire page.
- **Image Protection**: Automatically re-inverts images, videos, and canvases so they appear normal (not as photographic negatives). *Note: You can disable this in the code if you want everything inverted.*
- **No Permissions Required**: Does not request sensitive permissions like reading history or accessing tabs. It only injects a simple CSS style.
- **Manifest V3 Compliant**: Built using the latest Chrome extension standards.

## Installation

Since this is an unpacked extension, follow these steps to install it locally:

1. **Download/Clone the Repository**  
   Ensure you have all files (`manifest.json`, `content.js`) in a folder on your computer.

2. **Open Chrome Extensions Page**  
   Type `chrome://extensions/` into your browser's address bar and press Enter.

3. **Enable Developer Mode**  
   Toggle the switch labeled **"Developer mode"** in the top-right corner of the extensions page.

4. **Load Unpacked**  
   Click the **"Load unpacked"** button that appears.

5. **Select Folder**  
   Navigate to the folder containing the extension files and select it. The "Invert Colors" tile should now appear in your list of extensions.

6. **Visit Any Website**  
   Refresh any open tab or navigate to a new site. All colors will be inverted immediately.

## How It Works

The extension uses a Content Script (`content.js`) that injects a `<style>` tag into the document head. The core logic relies on the CSS property:

```css
html {
  filter: invert(1);
}