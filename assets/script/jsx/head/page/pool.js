/**
 * pool main.
 *
 * critical scripts library for course index page.
 *
 * @since 0.0.1
 *
 * @package gravite-helena
 * @subpackage script
 * @copyright 2025@almuhdilkarim <null@yuros.org>
 */

class gravite_booter{


    constructor() {
        this.data_time();
        this.page_core();  
    }


    data_time() {
        
        this.time = new Date();
        this.date = this.time.getDate();
        this.mont = this.time.getMonth() + 1;
        this.year = this.time.getFullYear();
    }

    
    // page load filter
    page_core() {

    }
}


new gravite_booter();