/*nacte cisla a pokud se nezadaji cisla tak tohodi chybu*/
function nactiCisla() {
    let a = parseFloat(document.getElementById("a").value);
    let b = parseFloat(document.getElementById("b").value);

    if (isNaN(a) || isNaN(b)) {
        throw "Musíš zadat obě čísla!";
    }

    return [a, b];
}
/*funkce na scitani*/
function scitani() {
    try {
        let [a, b] = nactiCisla();
        document.getElementById("vysledek").innerText = a + b;
    } catch (error) {
        alert(error);
    }
}
/*funkce na odcitani*/
function odcitej() {
    try {
        let [a, b] = nactiCisla();
        document.getElementById("vysledek").innerText = a - b;
    } catch (error) {
        alert(error);
    }
}
/*funkce na nasobeni*/
function nasob() {
    try {
        let [a, b] = nactiCisla();
        document.getElementById("vysledek").innerText = a * b;
    } catch (error) {
        alert(error);
    }
}
/*funkce na deleni*/
function del() {
    try {
        let [a, b] = nactiCisla();

        if (b === 0) {
            throw "Dělení nulou není povoleno!";
        }

        document.getElementById("vysledek").innerText = a / b;
    } catch (error) {
        alert(error);
    } finally {
        console.log("Výpočet dokončen");
    }
}
/*funkce na mocneni*/
function mocni(){
    try {
        let [a,b] = nactiCisla();
        document.getElementById("vysledek").innerText = Math.pow(a,b);
    } catch (error) {
        alert(error);
    }
}
/*funkce na odmocneni*/
function odmocni(){
    try {
        let [a,b] = nactiCisla();
        document.getElementById("vysledek").innerText = Math.sqrt(a,b);
    } catch (error) {
        alert(error);
    }
}
