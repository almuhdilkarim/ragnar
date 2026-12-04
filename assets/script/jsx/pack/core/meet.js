
export class rozard_meetup {

    constructor() {
        this.meet_tele();
    }

        // ------------------------------
    // FORUM MODULE
    // ------------------------------
    tele_make() {

        const contain = document.querySelector( '#forum-telegram' );
        const frameid = contain.getAttribute('data-title');
        const appuniq = contain.getAttribute('data-uniqe');
        const telebox = document.createElement( 'script' );

        telebox.src = 'https://comments.app/js/widget.js?3';
        telebox.setAttribute('data-comments-app-website', appuniq );
        telebox.setAttribute('data-limit', 5 );
        telebox.setAttribute('title', frameid );
        telebox.setAttribute('data-dislikes', 1 );
        telebox.setAttribute('data-dark', 1 );
        telebox.setAttribute('data-dark', 0 );
      
        contain.appendChild(telebox);

        return new Promise((resolve) => {
            setTimeout(function() {
                resolve("opened"); 
            }, 2000); 
        });
    }


    async meet_tele() {

        if ( location.hostname === "localhost" || location.hostname === "127.0.0.1" ) {
            return;
        }
        
        let parent = document.querySelector( '#forum-telegram' );
          
        if ( parent ) {
            let result = await this.tele_make();
            if ( result == "opened" ) {
                let frame = parent.firstElementChild;
                frame.setAttribute('title', parent.getAttribute('data-title') );
            }
        }
    }
}