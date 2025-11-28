/* script.js - Handles image preview and localStorage saving */

const imageInput = document.getElementById('imageInput');
const preview = document.getElementById('preview');
const removeButton = document.getElementById('removeButton');
const storageKey = 'profileImage';

// keep a copy of original placeholder HTML for reset
const placeholderHTML = preview.innerHTML;

function showImage(dataUrl) {
    // create image, set src and set alt
    const img = document.createElement('img');
    img.src = dataUrl;
    img.alt = 'Your profile image';

    // clear preview and add image
    preview.innerHTML = '';
    preview.appendChild(img);
}

function showPlaceholder() {
    preview.innerHTML = placeholderHTML;
}

// Load saved image on page load
(function loadSavedImage(){
    try{
        const saved = localStorage.getItem(storageKey);
        if (saved) {
            showImage(saved);
        } else {
            showPlaceholder();
        }
    } catch(err) {
        console.error('Error loading saved image:', err);
        showPlaceholder();
    }
})();

// Handle file selection
imageInput.addEventListener('change', function() {
    const file = this.files && this.files[0];
    if (!file) return; // nothing selected

    // Validate MIME type (simple check)
    if (!file.type.startsWith('image/')) {
        alert('Please choose an image file (PNG, JPG, GIF, etc.).');
        imageInput.value = '';
        return;
    }

    // If file is too large (> 2.5MB), warn user (localStorage limits vary by browser)
    const MAX_SIZE = 2.5 * 1024 * 1024; // 2.5 MB
    if (file.size > MAX_SIZE) {
        const goAhead = confirm('This image is larger than 2.5MB and might fail to save in Local Storage. Do you want to try anyway?');
        if (!goAhead) { imageInput.value = ''; return; }
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        const dataUrl = e.target.result;
        // Update preview and localStorage
        showImage(dataUrl);
        try{
            localStorage.setItem(storageKey, dataUrl);
        } catch (err){
            console.error('Failed to save image in localStorage:', err);
            // if we can't save to local storage, inform user
            alert('Could not save the image in Local Storage. It might be too large or storage is disabled.');
        }
    }

    reader.onerror = function(e){
        console.error('File read error:', e);
        alert('An error occurred while reading the file. Try another image.');
    }

    // read file as data URL
    reader.readAsDataURL(file);
});

// Remove saved image
removeButton.addEventListener('click', function(){
    const confirmRemoval = confirm('Remove the saved profile image?');
    if (!confirmRemoval) return;

    try{
        localStorage.removeItem(storageKey);
        showPlaceholder();
        imageInput.value = '';
    }catch(err){
        console.error('Failed to remove saved image:', err);
        alert('Could not remove the image from Local Storage.');
    }
});

// Optional: support drag and drop onto preview area
preview.addEventListener('dragover', function(e){ e.preventDefault(); preview.classList.add('drag'); });
preview.addEventListener('dragleave', function(e){ preview.classList.remove('drag'); });
preview.addEventListener('drop', function(e){
    e.preventDefault(); preview.classList.remove('drag');
    const dt = e.dataTransfer;
    if (!dt || !dt.files || !dt.files.length) return;
    const file = dt.files[0];
    // simulate selection
    const fileList = new DataTransfer();
    fileList.items.add(file);
    imageInput.files = fileList.files;
    // trigger change
    imageInput.dispatchEvent(new Event('change'));
});
