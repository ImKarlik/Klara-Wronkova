/*funkce ktera vezme hodnoty a zkontroluje jestli to je cislo a jestli je kladne*/
function preved() {
    let hodnota = parseFloat(document.getElementById("hodnota").value);
    let jednotka = document.getElementById("jednotka").value;

    if (isNaN(hodnota)) {
        alert("Zadej číslo!");
        return;
    }

    if (hodnota <= 0) {
        alert("Zadej kladné číslo!");
        return;
    }

    let vysledek;

    if (jednotka === "mm") vysledek = hodnota / 1000 + " m";
    if (jednotka === "cm") vysledek = hodnota / 100 + " m";
    if (jednotka === "m") vysledek = hodnota * 100 + " cm";

    document.getElementById("vysledek").innerText = vysledek;
}
