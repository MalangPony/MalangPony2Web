import * as ImagePopup from "./image_popup.js";
import * as GalleryImagesData from "../gallery/images.js";
import * as L2D from "./l2d.js";

let gallery_grid = document.getElementById("memories-gallery-grid");

let populated=false;
export function populate_gallery(){
	if (populated) return;
	populated=true;
	
	let images_list=[];
	for (const idat of GalleryImagesData.gallery_data){
		let fn = idat.filename;
		let tp = "gallery/"+idat.thumbpath;
		let op = "gallery/"+idat.origpath;
		
		let img = document.createElement("img")
		img.src = tp;
		img.classList.add("gallery-thumbnail");
		
		let rot = (
			(fn[0]==="D") || 
			(fn==="16+18+22E1.jpg") || 
			(fn==="24+26+28E1.jpg") || 
			(fn==="32+36E1.jpg")
		);
		
		images_list.push({
			"url":op,
			"title":fn,
			"dl_link":op,
			"rotatable":rot
		});
		let idx = images_list.length;
		
		img.addEventListener(
			"click",(e)=>{
				if (!L2D.click_test(e)){
					ImagePopup.popup_images(images_list,idx-1);
				}
		});
		img.style.cursor="pointer";
		
		gallery_grid.appendChild(img);
	}
}
