/**
 * item work.
 *
 * defers scripts library for course trainng posttype.
 *
 * @since 0.0.1
 *
 * @package gravite-helena
 * @subpackage script
 * @copyright 2025@almuhdilkarim <null@yuros.org>
 */

import { rozard_engine } from '../../core/main.js';


class gravite_helena_work {


    constructor() {

        this.face = window.screen.width;
        this.core = new rozard_engine();
        this.boot = new luther_booter();

        this.action_navi();
        this.action_work();
        this.action_side();
        this.action_lang();
        this.secure_lock();
    }


    // ------------------------------
    // NAVI MODULE
    // ------------------------------
    action_navi() {

        this.core.body_data( "open-time", "open", "open-time" );

        if ( this.screen  > 1024 ) {
            return
        }
        
        this.core.body_data( "mobi-meet", "meet", 'data-mobi' );
        this.core.body_data( "mobi-post", "post", 'data-mobi' );
        this.core.body_data( "mobi-work", "work", 'data-mobi' );
        this.core.body_data( "mobi-eval", "eval", 'data-mobi' );
        this.core.body_data( "mobi-task", "task", 'data-mobi' );
    }


    // ------------------------------
    // WORK MODULE
    // ------------------------------
    action_work() {

        if ( ! document.getElementById('open-work') ) {
            return
        }

        let status = false;
        let parent =  document.getElementById('open-work')
        let textua =  parent.querySelector('.text.bold.capital')

        parent.addEventListener('click', (event)=> {

            event.preventDefault();
            ( status == true  ) ? textua.innerText = "Tutorial" : textua.innerText =  "Close";
            ( status == true  ) ? status = false : status = true ;
        });
    }

    
    action_side() {

        if ( this.screen  < 1360 ) {
            return
        }

        window.addEventListener('scroll', ()=> {

            let  element = document.getElementById("navpage");

            if (window.pageYOffset > 100) {
                element.classList.add('sticky');
            } 

            if (window.pageYOffset < 100) {
                element.classList.remove('sticky');
            }
        })
    }


    action_lang() {

        let area=document.getElementById('langnav');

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

new gravite_helena_work();