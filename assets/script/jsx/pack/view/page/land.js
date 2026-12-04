/**
 * land main.
 *
 * defers scripts library for course home.
 *
 * @since 0.0.1
 *
 * @package gravite-helena
 * @subpackage script
 * @copyright 2025@almuhdilkarim <null@yuros.org>
 */


import { rozard_engine } from '../../core/main.js';
import { luther_booter } from '../part/boot.js'


class gravite_luther_home {


    constructor() {

        this.face =  window.screen.width;
        this.boot = new luther_booter();
        this.core = new rozard_engine();

        this.action_navi();
        this.action_lang();
    }


    // ------------------------------
    // NAVI MODULE
    // ------------------------------

    action_navi() {
 
        if ( this.face > 1024 ) {
            return
        }

        this.core.body_data( "mobi-meet", "meet", 'data-mobi' );
        this.core.body_data( "mobi-post", "post", 'data-mobi' );
        this.core.body_data( "mobi-work", "work", 'data-mobi' );
        this.core.body_data( "mobi-eval", "eval", 'data-mobi' );
        this.core.body_data( "mobi-task", "task", 'data-mobi' );
    }


    action_lang() {

        let area=document.querySelector('.core.pool.lang');

        document.getElementById('open-lang').addEventListener('click', ()=> {

            let stat =  document.body.getAttribute( "open-lang" )

            if ( stat == 'open' ) {
                document.body.removeAttribute( "open-lang" );
            }
            else {
                document.body.setAttribute( "open-lang", "open" );
            }
        
            area.addEventListener('mouseleave', ()=> {
               document.body.removeAttribute( "open-lang" );
            })
        })
    }
}


new gravite_luther_home();