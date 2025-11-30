document.addEventListener('DOMContentLoaded', () => {
    const editor = document.getElementById('editor');
    
    // --- Configuration ---
    // Time (in milliseconds) after the last keypress before fading starts
    const FADE_DELAY = 3000; // 3 seconds
    
    // The opacity level the text will fade down to
    const MIN_OPACITY = 0.1; 
    
    // --- State Variables ---
    let fadeTimer;

    // Function to set the editor to full visibility (1.0)
    const resetVisibility = () => {
        editor.style.opacity = 1.0;
    };

    // Function to initiate the fading process
    const startFading = () => {
        editor.style.opacity = MIN_OPACITY;
    };

    // Core handler function for every input event
    const handleInput = () => {
        // 1. Immediately reset the text to full visibility
        resetVisibility();
        
        // 2. Clear any existing pending fade timer
        clearTimeout(fadeTimer);

        // 3. Set a new timer to call startFading() after the FADE_DELAY
        fadeTimer = setTimeout(startFading, FADE_DELAY);
    };

    // Listen for keydown events (or 'input' for better handling of non-keypress changes)
    editor.addEventListener('keydown', handleInput);
    
    // Optional: Also listen for 'paste' or 'drop' events if you want external input to count
    editor.addEventListener('paste', handleInput);

    // Initial call to set the first timer when the page loads, 
    // in case the user doesn't immediately start typing.
    // However, it's often better to let it start fully visible and fade out only after input stops.
    // For this example, we'll keep it simple and let the first keypress trigger the action.
    
    // Ensure the editor starts with full visibility on load
    resetVisibility(); 
});