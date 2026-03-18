   let cssVariable = 'class-name';
   document.addEventListener('DOMContentLoaded', restrictImageMaximize);
   function restrictImageMaximize(){
        let gridSelector = document.getElementsByClassName(cssVariable);
        for (const image of gridSelector) {
        	var grid = image;
        	var imageSelect = grid.querySelectorAll('.hb-grid-item');
            for(const image of imageSelect){
            	image.addEventListener('click', (event) => {
                    event.preventDefault();
                    event.stopPropagation();
            	},true);
    		}       
    	}
   }
