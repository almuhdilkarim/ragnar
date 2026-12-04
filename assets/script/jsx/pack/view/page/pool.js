/**
 * item pool.
 *
 * defers scripts library for course module posttype.
 *
 * @since 0.0.1
 *
 * @package gravite-helena
 * @subpackage script
 * @copyright 2025@almuhdilkarim <null@yuros.org>
 */


import { rozard_engine } from '../../core/main.js';
import { rozard_meetup } from '../../core/meet.js';
import { luther_booter } from '../part/boot.js'

class gravite_helena_post {


    constructor() {

        this.face = window.screen.width;
        this.core = new rozard_engine();
        this.meet = new rozard_meetup();
        this.boot = new luther_booter();


        this.action_navi();
        //this.action_chat();  
        //this.action_read();    
        //this.action_side();
    }



    // ------------------------------
    // NAVI MODULE
    // ------------------------------
    action_navi() {

        this.core.body_data("open-chat", "open", "open-chat");
        this.core.body_data("open-read", "open", "open-read");
        this.core.body_data("open-lang", "open", "open-lang");
        this.core.body_data("open-post", "post", "data-mobi");
        this.core.body_data("open-task", "task", "data-mobi");
        this.core.body_data("open-work", "work", "data-mobi");


        if ( this.face  > 1024 ) {
            return
        }

        this.core.body_data( "mobi-meet", "meet", 'data-mobi' );
        this.core.body_data( "mobi-post", "post", 'data-mobi' );
        this.core.body_data( "mobi-work", "work", 'data-mobi' );
        this.core.body_data( "mobi-eval", "eval", 'data-mobi' );
        this.core.body_data( "mobi-task", "task", 'data-mobi' );
    }


    // ------------------------------
    // POST MODULE
    // ------------------------------
    action_read() {

        if ( this.face  < 1024 ) {
            return
        }

        let readst = false;
        let readac =  document.getElementById('open-read')
        let readex =  readac.querySelector('.text.bold.capital')

        readac.addEventListener('click', (event)=> {

            event.preventDefault();
            ( readst == true  ) ? readex.innerText = "Enroll" : readex.innerText =  "Normal";
            ( readst == true  ) ? readst = false : readst = true ;
        });
    }


    action_chat() {

        let forust = false;
        let foruac =  document.getElementById('open-chat')
        let foruex =  foruac.querySelector('.text.bold.capital')

        foruac.addEventListener('click', (event)=> {
            event.preventDefault();
            ( forust == true  ) ? foruex.innerText = "Forum" : foruex.innerText =  "Close";
            ( forust == true  ) ? forust = false : forust = true ;
        });
    }


    action_side() {

        if ( this.face <= 1360 ) {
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
}

new gravite_helena_post();