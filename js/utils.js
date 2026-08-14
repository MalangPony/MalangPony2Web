/*
 * Small miscellaneous routines.
 * 
 */


// Keep track of FPS.
export class FPS_Counter{
	history_window_seconds=30;
	frame_times_ms=[];
	// Report a frame drawn.
	frame(){
		let t=performance.now();
		this.frame_times_ms.push(t);
		while(this.frame_times_ms[0]<t-this.history_window_seconds*1000){
			this.frame_times_ms.shift();
		}
	}
	// Milliseconds per frame
	calculate_mspf(window_ms){
		let window_start_ms=performance.now()-window_ms;
		let frame_count=0;
		let index=this.frame_times_ms.length-1;
		if (index<0) return NaN;
		let end_ms=this.frame_times_ms[index];
		let start_ms=0;
		while (index>=0){
			if (this.frame_times_ms[index]<window_start_ms) break;
				
			start_ms=this.frame_times_ms[index];
			index--;
			frame_count++;
		}
		frame_count--; // we are counting intervals between frames, so...
		if (frame_count<1) return NaN;
		return (end_ms-start_ms)/frame_count;
	}
	calculate_fps(window_ms){
		return 1000/this.calculate_mspf(window_ms);
	}
	fps_1sec(){
		return this.calculate_fps(1000);
	}
	fps_10sec(){
		return this.calculate_fps(10000);
	}
}

export function linear_map(input_min,input_max,x,out_min,out_max,clamp=true){
	let range_input=input_max-input_min;
	let range_output=out_max-out_min;
	let ratio=(x-input_min)/range_input;
	
	if (clamp && (ratio<0)) ratio=0;
	if (clamp && (ratio>1)) ratio=1;
	
	return ratio*range_output+out_min;
}

// Ported from Google Material Icons
function generate_gmi(fill,path){
	let svg=document.createElementNS("http://www.w3.org/2000/svg", "svg");
	svg.setAttributeNS(null,"viewBox","0 -960 960 960");
	svg.setAttribute("fill",fill);
	let svg_path=document.createElementNS("http://www.w3.org/2000/svg","path");
	svg_path.setAttribute("d",path);
	svg.appendChild(svg_path);
	return svg;
}

// close_24dp_000000_FILL0_wght700_GRAD0_opsz24.svg
export function generate_svg_cross(fill){
	return generate_gmi(fill,
		"m256-168-88-88 224-224-224-224 88-88 224 224 224-224 88 88-224 224 224 224-88 88-224-224-224 224Z"
	);
}
//download_2_48dp_1F1F1F_FILL1_wght400_GRAD0_opsz24.svg
export function generate_svg_download(fill){
	return generate_gmi(fill,
		"M160-80v-80h640v80H160Zm320-160L200-600h160v-280h240v280h160L480-240Z"
	);
}
//chevron_right_48dp_FFFFFF_FILL1_wght600_GRAD0_opsz48.svg
export function generate_svg_chevron_right(fill){
	return generate_gmi(fill,
		"m516.43-481-198-198L375-735.57 629.57-481 375-226.43 318.43-283l198-198Z"
	);
}
//chevron_left_48dp_FFFFFF_FILL1_wght600_GRAD0_opsz48.svg
export function generate_svg_chevron_left(fill){
	return generate_gmi(fill,
		"M561-226.43 306.43-481 561-735.57 617.57-679l-198 198 198 198L561-226.43Z"
	);
}
//flip_camera_android_48dp_FFFFFF_FILL1_wght600_GRAD0_opsz48.svg
export function generate_svg_rotate(fill){
	return generate_gmi(fill,
		"M480-70.39q-145.65 0-257.04-91.09-111.4-91.09-140.7-233.74h80.22q29.18 108.68 117.27 177.14 88.08 68.47 200.25 68.47 89.4 0 165.18-44.28T765.96-315H649.65v-80.22h246.18v251.05h-78.79v-105.61q-57.56 84.04-146.43 131.72Q581.74-70.39 480-70.39ZM409-409q-30-30-30-72t30-72q30-30 72-30t72 30q30 30 30 72t-30 72q-30 30-72 30t-72-30ZM64.17-565.78v-250.61h79.79v103.61q57.56-83.48 145.93-130.16 88.37-46.67 190.11-46.67 146.35 0 257.9 90.59 111.54 90.59 141.4 233.24h-80.78q-29.43-108.74-117.73-177.18-88.3-68.43-200.79-68.43-88.6 0-164.06 44.78-75.46 44.78-120.9 120.61h116.31v80.22H64.17Z"
	);
}

export function save_canvas_to_file(canvas){
  canvas.toBlob((b)=>{
    let url = URL.createObjectURL(b);
    let a = document.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = 'canvas.png';
    document.body.appendChild(a);
    a.click();
  })
}



// Return a shuffled copy of the array
export function shuffle_array(a){
	let original=Array.from(a);
	let result=[];
	while (original.length>0) {
		let random_index=Math.floor(Math.random()*original.length);
		let random_element=original.splice(random_index,1)[0];
		result.push(random_element);
	}
	return result;
}
