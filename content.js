// Check if we've already added the style to avoid duplicates
if (!document.getElementById('inverted-colors-style')) {
  
  // Create the <style> element
  const style = document.createElement('style');
  style.id = 'inverted-colors-style';
  
  // Use CSS filter to invert colors. 
  // Note: This affects images too. If you want to exclude images, use more specific selectors.
  style.textContent = `
    html {
      filter: invert(1) !important;
      background-color: #000 !important; /* Prevent white flash */
    }
    
    /* Optional: Re-invert images so they look normal again */
    img, video, canvas, svg image {
      filter: invert(1) !important;
    }
    
    /* Optional: Fix dark mode elements that might get double-inverted */
    .dark-mode-fix {
      filter: none !important;
    }
  `;
  
  // Append to head
  document.head.appendChild(style);
  
  console.log("Colors inverted by extension.");
}