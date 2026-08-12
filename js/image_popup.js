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

let anim=null;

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
	e.stopPropagation();
	
}

function load_done(){
	loading_indicator.style.display="none";
}

export function popup_image(url,title=null,dl_link=null){
	
	img.src="";
	image_popup_dom.style.display="flex";
	loading_indicator.style.display="block";
	img.src=url;
	
	if (!dl_link) {
		download_anchor.href="";
		download_btn.style.display="none";
	}else {
		download_anchor.href=dl_link;
		download_btn.style.display="block";
	}
	
	if (!title) {
		title_display.innerHTML="";
		title_display.style.display="none";
	}else {
		title_display.innerHTML=title;
		title_display.style.display="block";
	}
	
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

download_btn.addEventListener("click",(e)=>{
	e.stopPropagation();
});
title_display.addEventListener("click",(e)=>{
	e.stopPropagation();
});
