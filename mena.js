/*tabulka s kurzy*/
let kurzy = {
    CZK: 1,
    EUR: 24.30,
    USD: 20.66,
    GBP: 27.9,
    JPY: 0.13
};
/*zkontroluje jestli jste zadali cislo a jestli je kladne*/
/*funkce ktera veme podle vyberu z tabulky menu a prevede kolik by za to mel podle zadaneho cisla*/
function prevestMenu() {
    try {
        let castka = parseFloat(document.getElementById("castka").value);
        let z = document.getElementById("z").value;
        let na = document.getElementById("na").value;

        if (isNaN(castka)) {
            throw "Musíš zadat částku!";
        }

        if (castka <= 0) {
            alert("Zadej kladné číslo!");
            return;
        }

        let castkaVCzk = castka * kurzy[z];
        let vysledek = castkaVCzk / kurzy[na];

        document.getElementById("vysledek").innerText =
            `${castka} ${z} = ${vysledek.toFixed(2)} ${na}`;

    } catch (chyba) {
        alert(chyba);
    }
}
