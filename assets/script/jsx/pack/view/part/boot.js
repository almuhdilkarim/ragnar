
export function luther_booter() {

    document.getElementById('open-meet').addEventListener('click', ()=> {
        document.body.setAttribute("data-side", "meet")
    });

    document.getElementById('open-vars').addEventListener('click', ()=> {
        document.body.setAttribute("data-side", "vars")
    });
}