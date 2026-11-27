# Rajwada Invites

A minimal wedding invitation showcase inspired by Rajasthan. The site reads its gallery from `Design/designs.json` and displays the corresponding image files from `Design/`.

## Add another design

1. Put the image file in the `Design` folder. PNG, JPG, JPEG, and WebP files work.
2. Open `Design/designs.json` and add an entry inside the `designs` list:

   ```json
   {
     "file": "your new invitation.png",
     "title": "A short display name",
     "subtitle": "A FEW WORDS ABOUT THE DESIGN",
     "alt": "A description of what the invitation looks like"
   }
   ```

3. Add a comma after the previous entry, save the file, and refresh the website.

The image filename in `file` must match the filename in `Design` exactly.
