import * as ImagePopup from "./image_popup.js";
import * as GalleryImagesData from "../gallery/images.js";
import * as L2D from "./l2d.js";

let gallery_grid = document.getElementById("memories-gallery-grid");

for (const idat of GalleryImagesData.gallery_data){
	let fn = idat.filename;
	let tp = "gallery/"+idat.thumbpath;
	let op = "gallery/"+idat.origpath;
	
	let img = document.createElement("img")
	img.src = tp;
	img.classList.add("gallery-thumbnail");
	
	img.addEventListener(
		"click",(e)=>{
			if (!L2D.click_test(e)){
				ImagePopup.popup_image(op,fn,op);
			}
	});
	img.style.cursor="pointer";
	
	gallery_grid.appendChild(img);
}
