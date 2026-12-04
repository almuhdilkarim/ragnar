
export class rozard_engine {

    constructor() {
        this.secure_lock();
    }

    
    body_data( action, value, props ) {

        let states = 'off';
        let initia = document.getElementById(action);
        let target = ( ! props ) ? 'data-mobi' : props ;

        // validate action
        if ( ! initia ){ return }

        initia.addEventListener('click', ()=> {
            states = (states === 'on') ? 'off' : 'on';
            ( states == 'off' ) ? document.body.removeAttribute(target) : document.body.setAttribute( target, value );
        })
    }


    // ------------------------------
    // LOCK MODULE
    // ------------------------------
    secure_lock() {

        if ( location.hostname === "localhost" || location.hostname === "127.0.0.1" ) {
            return;
        }
        
        window.addEventListener('contextmenu', function(e) {
            e.preventDefault(); 
        });

        document.onkeydown = (e) => {
            if (e.key == 123) {
                e.preventDefault();
            }
            if (e.ctrlKey && e.shiftKey && e.key == 'I') {
                e.preventDefault();
            }
            if (e.ctrlKey && e.shiftKey && e.key == 'C') {
                e.preventDefault();
            }
            if (e.ctrlKey && e.shiftKey && e.key == 'J') {
                e.preventDefault();
            }
            if (e.ctrlKey && e.key == 'U') {
                e.preventDefault();
            }
        };
    }
}