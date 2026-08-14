import * as Global from "./global.js";
import * as Utils from "./utils.js";
import * as L2D from "./l2d.js";

const image_popup_dom = document.getElementById("image-popup");
const loading_indicator = document.getElementById("image-popup-loading-indicator");
const img = document.getElementById("image-popup-img");
const download_anchor = document.getElementById("image-popup-download-anchor");
const title_display = document.getElementById("image-popup-title-display");

const close_btn = document.getElementById("image-popup-close-button");
let close_svg=Utils.generate_svg_cross("#FFFFFF");
close_btn.appendChild(close_svg);

const download_btn = document.getElementById("image-popup-download-button");
let download_svg=Utils.generate_svg_download("#FFFFFF");
download_btn.appendChild(download_svg);

const prev_btn = document.getElementById("image-popup-prev-button");
let prev_svg=Utils.generate_svg_chevron_left("#FFFFFF");
prev_btn.appendChild(prev_svg);

const next_btn = document.getElementById("image-popup-next-button");
let next_svg=Utils.generate_svg_chevron_right("#FFFFFF");
next_btn.appendChild(next_svg);

const rotate_btn = document.getElementById("image-popup-rotate-button");
let rotate_svg=Utils.generate_svg_rotate("#FFFFFF");
rotate_btn.appendChild(rotate_svg);


let anim=null;

let popup_active = false;

function popup_hide(e){
	
	if (anim != null) anim.finish();
	
	anim = image_popup_dom.animate(
		[{opacity:"1.0"},{opacity:"0.0"}],
		{duration:200,easing:"linear"}
	)
	
	anim.onfinish=(e)=>{
		image_popup_dom.style.opacity="0.0";
		image_popup_dom.style.display="none";
	};
	
	if (!Global.animated) anim.finish();
	
	L2D.mouse_event_enable();
	
	current_image_list=[];
	current_index=0;
	popup_active=false;
	
	e.stopPropagation();
	
}

function load_done(){
	loading_indicator.style.display="none";
}

export function popup_image(url,title=null,dl_link=null){
	popup_images([{
		"url":url,
		"title":title,
		"dl_link":dl_link
	}],0);
}

let current_image_list=[];
let current_index=0;
let rotated=false;
function update_index(){
	let idat=current_image_list[current_index];
	
	loading_indicator.style.display="block";
	img.src=idat.url;
	
	if (!idat.dl_link) {
		download_anchor.href="";
		download_btn.style.display="none";
	}else {
		download_anchor.href=idat.dl_link;
		download_btn.style.display="block";
	}
	
	if (!idat.title) {
		title_display.innerHTML="";
		title_display.style.display="none";
	}else {
		title_display.innerHTML=idat.title;
		title_display.style.display="block";
	}
	
	if (current_image_list.length==1){
		prev_btn.style.display="none";
		next_btn.style.display="none";
	}else{
		prev_btn.style.display="block";
		next_btn.style.display="block";
		if ((current_image_list.length-1)==current_index){
			next_svg.style.opacity=0.4;
		}else{
			next_svg.style.opacity=1.0;
		}
		if (current_index==0){
			prev_svg.style.opacity=0.4;
		}else{
			prev_svg.style.opacity=1.0;
		}
	}
	
	let rotatable = (
		(idat.title[0]==="D") || 
		(idat.title[0]==="1") || 
		(idat.title[0]==="2") || 
		(idat.title[0]==="3")
	);
	if (rotatable){
		rotate_btn.style.display="block";
	}else{
		rotate_btn.style.display="none";
	}
	
	img.style.transform="";
	rotated=false;
}

export function rotateImage(){
	if (rotated){
		rotated=false;
		img.style.transform="";
	}else{
		rotated=true;
		img.style.transform="rotate(180deg)";
	}
}

export function popup_images(image_list,index){
	img.src="";
	image_popup_dom.style.display="flex";
	
	popup_active=true;
	
	current_image_list=image_list;
	current_index=index;
	update_index();
	
	if (anim != null) anim.finish();
	
	anim = image_popup_dom.animate(
		[{opacity:"0.0"},{opacity:"1.0"}],
		{duration:200,easing:"linear"}
	)
	
	anim.onfinish=(e)=>{
		image_popup_dom.style.opacity="1.0";
	};
	
	if (!Global.animated) anim.finish();
	
	L2D.mouse_event_disable();
}


image_popup_dom.addEventListener("click",popup_hide);
img.addEventListener('load',load_done);

export function nextImage(){
	if (current_image_list){
		if (current_index<(current_image_list.length-1)) {
			current_index++;
			update_index();
		}
	}
}
export function prevImage(){
	if (current_image_list){
		if (current_index>0) {
			current_index--;
			update_index();
		}
	}
}


download_btn.addEventListener("click",(e)=>{
	e.stopPropagation();
});
title_display.addEventListener("click",(e)=>{
	e.stopPropagation();
});
prev_btn.addEventListener("click",(e)=>{
	prevImage();
	e.stopPropagation();
});
next_btn.addEventListener("click",(e)=>{
	nextImage();
	e.stopPropagation();
});
rotate_btn.addEventListener("click",(e)=>{
	rotateImage();
	e.stopPropagation();
});

window.addEventListener("keydown",(e)=>{
	let k = e.key;
	let c = e.keyCode;
	//console.log("KD "+k+" / "+c);
	if (k=="ArrowRight"){
		nextImage();
	} else if (k=="ArrowLeft"){
		prevImage();
	}
})
