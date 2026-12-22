var e=()=>typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;function t(t,{duration:n=260}={}){if(e())return{duration:0};let{offsetTop:r,offsetLeft:i,offsetWidth:a,offsetHeight:o}=t;return{duration:n,css:e=>`
			opacity: ${e};
			position: absolute;
			top: ${r}px;
			left: ${i}px;
			width: ${a}px;
			height: ${o}px;
			margin: 0;
			pointer-events: none;
			z-index: 5;
		`}}export{t};