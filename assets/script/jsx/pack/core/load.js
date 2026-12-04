/**
 * load.
 *
 * deffers scripts library for gravite helena.
 *
 * @since 0.0.1
 *
 * @package gravite-helena
 * @subpackage script
 * @copyright 2025@almuhdilkarim <null@yuros.org>
 */


class gravite_loader {

    constructor() {


        this.load_pict_stat = false;
        this.load_page_time = false;
        this.load_info_time = false;
        this.load_buto_time = false;
        this.load_pict();
        this.load_time();
        this.pure_boot();
    }


    // ------------------------
    // PICTURE LOAD FUNCTION
    // ------------------------

    load_pict_lazy() {

        let image = Array.prototype.slice.call(document.querySelectorAll('.canvapic.normal'));

        // render image to canvas
        image.forEach( canvas => {


            const img = new Image();
            const uri = canvas.dataset.url;
            const rwe = canvas.dataset.rwe;
            const rhe = canvas.dataset.rhe;
            const ctx = canvas.getContext("2d");

            img.onload = function() {

                // get image natural width
                let image_widths = img.naturalWidth;
                let image_height = img.naturalHeight;
                
                // get current image ratio
                let ratios = img.naturalWidth / img.naturalHeight ;

                // set render target ratio
                let ratiot = rwe / rhe;

                // set target output sizes
                let output_widths = image_widths;
                let output_height = image_height;
                let output_xvecto = 0;
                let output_yvecto = 0;

    
                // calculate the output dimensions and position to maintain the ratio
                if ( ratios > ratiot ) {

                    // image is wider than the target ratio and crop the width
                    output_widths = image_height * ratiot;
                    output_xvecto = (image_widths - output_widths) * 0.5; // Center the crop horizontally

                } else if ( ratios < ratiot ) {

                    // image is taller than the target ratio and crop the height
                    output_height = image_widths / ratiot;
                    output_yvecto = (image_height - output_height) * 0.5; // Center the crop vertically
                }

                // setup canvas size
                canvas.width  = output_widths;
                canvas.height = output_height;

                // render image to canvas
                ctx.drawImage(img, output_xvecto, output_yvecto, output_widths, output_height, 0, 0, output_widths, output_height);

                // clear loader dataclass
                canvas.classList.remove('canvapic');
                canvas.classList.remove('normal');

                // clear loader attribute
                canvas.removeAttribute('data-rwe');
                canvas.removeAttribute('data-rhe');
                canvas.removeAttribute('data-url');

                // set opening animations
                canvas.classList.add('canvases');
            };

            // load image object befor render to canvas element
            img.src = uri;

        })

        this.load_pict_stat = true;
    }


    load_pict_init() {

        // https://coreui.io/blog/how-to-check-if-an-element-is-visible-in-javascript

        let images = Array.prototype.slice.call(document.querySelectorAll('.canvapic.critical'));

        images.forEach( item => {

            let canvas = item
            const img = new Image();
            const uri = canvas.dataset.url;
            const rwe = canvas.dataset.ratiox;
            const rhe = canvas.dataset.ratioy;
            const ctx = canvas.getContext("2d");

            img.onload = function() {

                // get image natural width
                let image_widths = img.naturalWidth;
                let image_height = img.naturalHeight;
                
                // get current image ratio
                let ratios = img.naturalWidth / img.naturalHeight ;

                // set render target ratio
                let ratiot = rwe / rhe;

                // set target output sizes
                let output_widths = image_widths;
                let output_height = image_height;
                let output_xvecto = 0;
                let output_yvecto = 0;

                // calculate the output dimensions and position to maintain the ratio
                if ( ratios > ratiot ) {

                    // image is wider than the target ratio and crop the width
                    output_widths = image_height * ratiot;
                    output_xvecto = (image_widths - output_widths) * 0.5; // Center the crop horizontally

                } else if ( ratios < ratiot ) {

                    // image is taller than the target ratio and crop the height
                    output_height = image_widths / ratiot;
                    output_yvecto = (image_height - output_height) * 0.5; // Center the crop vertically
                }

                // setup canvas size
                canvas.width  = output_widths;
                canvas.height = output_height;

                // render image to canvas
                ctx.drawImage(img, output_xvecto, output_yvecto, output_widths, output_height, 0, 0, output_widths, output_height);

                // clear loader dataclass
                canvas.classList.remove('canvapic');
                canvas.classList.remove('critical');

                // clear loader attribute
                canvas.removeAttribute('data-rwe');
                canvas.removeAttribute('data-rhe');
                canvas.removeAttribute('data-url');

                // set opening animations
                canvas.classList.add('canvases');

            };

            // load image object befor render to canvas element
            img.src = uri;
        })
    }


    load_pict() {
        this.load_pict_init();
        window.addEventListener('mousemove',  this.load_pict_lazy );
        window.addEventListener('touchstart', this.load_pict_lazy );
    }


    // ------------------------
    // TIMEMODE LOAD FUNCTION
    // ------------------------


    load_time_proc(items) {

        items.forEach( object => {


            let lease = Number( object.dataset.lease )
            let close = Number( object.dataset.close )
            let timer = Number( Date.now().toString().slice(0, -3) );


            if ( timer >= lease && timer <= close ) {
                object.classList.remove('timestamp');
                object.removeAttribute('data-lease');
                object.removeAttribute('data-close');
                return
            }
            else if ( timer >= lease && close < 0 ) {
                object.classList.remove('timestamp');
                object.removeAttribute('data-lease');
                object.removeAttribute('data-close');
                return
            }
            else if ( timer >= lease && !close ) {
                object.classList.remove('timestamp');
                object.removeAttribute('data-lease');
                object.removeAttribute('data-close');
                return
            }
            else {
                object.remove();
            }
        })
    }

    
    load_time_page() {
        let target = Array.prototype.slice.call( document.querySelectorAll('.page.timestamp') );
        this.load_time_proc(target);
        this.load_page_time = true;
    }


    load_time_buto() {
        let target = Array.prototype.slice.call( document.querySelectorAll('button.timestamp') );
        this.load_time_proc(target);
        this.load_buto_time = true;
    }


    load_time_info() {

        let target = Array.prototype.slice.call( document.querySelectorAll('.core.misc.info.timestamp') );

        target.forEach( object => {

            let lease = Number( object.dataset.lease )
            let close = Number( object.dataset.close )
            let timer = Number( Date.now().toString().slice(0, -3) );

            if ( timer <= lease || timer >= close  ) {
                object.classList.remove('timestamp');
            }
            else {
                object.remove();
            }
        })

        this.load_info_time = true;
    }


    load_time() {
        this.load_time_buto();
        this.load_time_info();
        this.load_time_page();
    }


    // ------------------------
    // DESTROY LOADER
    // ------------------------

    pure_drop() {

        // remove dropdown menu for spesific width of screen
        let screen =  window.screen.width;
        
        if ( screen <= 1024 || screen >= 1360 ) {

            let parent =  document.getElementById('session');
            let drople = Array.prototype.slice.call( parent.querySelectorAll('.drop') );

            drople.forEach( item => {
                item.remove();
            })
        }
    }


    pure_proc() {

        let screen = window.screen.width;
        let mobina = document.getElementById('mobinav')
        let takepa = document.getElementById('take-page')
        let booter = document.getElementById('gravite-script-booter')
        let loader = document.getElementById('gravite-script-loader')


        if ( this.load_pict_stat == false ) {
            return
        }

        if ( this.load_page_time == false ) {
            return
        }

        if ( this.load_buto_time == false ) {
            return
        }

        if ( this.load_info_time == false ) {
            return
        }

        // remove mobinav for desktop
        if ( screen > 1024 && mobina ) {
            mobina.remove();
        }

        // script self desctructions
        if ( booter ) {
            booter.remove();
        }

        if ( loader ) {
            loader.remove();
        }

        if ( screen > 1024 && takepa ) {
            takepa.remove();
        }
    }


    pure_maid() {

        if ( document.getElementById('vend-mermaid') ) {
            document.getElementById('vend-mermaid').remove();
        } 
    }


    pure_boot() {
        window.addEventListener('load', this.pure_maid );
        window.addEventListener('load', this.pure_drop );
        window.addEventListener('mousemove',  this.pure_proc );
        window.addEventListener('touchstart', this.pure_proc );
    }
}

new gravite_loader();