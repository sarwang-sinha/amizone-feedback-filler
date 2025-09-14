# Amizone feedback filler

Fill Amizone feedback in seconds  A lightweight JS script for Amity students that auto-fills faculty feedback with neutral ratings and an okay comment. Just copy, paste it in your browser console, and you're done quick, simple, and saves you from the boring task of filling feedback manually.

## Features
- Automatically selects **Neutral** for every rating.
- Fills the comments box with a default message: `"okay"`.
- Works directly in the browser console.
- You can manually change ratings or comments if you want.

## Usage Instructions

1. **Log in** to your Amizone account and navigate to the **My Faculty** tab.  
2. Open the feedback portal of any faculty, 
   - Open the browser’s Developer Tools, then open the console. 
   - Or press `Ctrl+Shift+I` (Windows/Linux) or `Cmd+Option+I` (Mac).  
3. Click on the **Console** tab within the Developer Tools panel.  
4. **Paste the contents** of `amizone-feedback-filler.js` into the console.  
5. Press **Enter** to execute the script.  

The script will automatically:
- Select neutral ratings for all feedback questions.  
- Fill the comment box with a default comment ‘okay’.

## Customization

You can customize the script according to your preferences:

### Ratings
The script selects specific checkboxes using their index.  
To change which ratings are selected, modify these lines in `amizone-feedback-filler.js`

```javascript
[...Array(25)].forEach((_, i) => markChecked(2 + i * 5));
[...Array(3)].forEach((_, i) => markChecked(125 + i * 2));
```
Adjust the numbers to select different checkboxes as needed.

To change the default comment that will be filled in the feedback form, update this line:

```javascript
commentBox.value = "okay";
```




> ⚠️ Use responsibly. This script is intended to save time for students and should not be misused.

