This directory contains the gallery images and thumbnails.  
The actual images are not included in the repository as they are quite big.  
The example gallery files were flagged by using `git update-index --assume-unchanged`

Put your images in the `MPN2-Gallery-Full/` directory and run `thumbgen.py`  
The script requires imagemagick to run.  
The script will generate the thumbnails and create the `MPN2-Gallery-Thumbs/` directory and `images.js` file.
