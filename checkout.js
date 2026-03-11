const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData() {

    let customerName = PARAMS.get("customer");
    document.getElementById("greetings").innerText = `This is Aling Nena's Tindahan! Hello po, ${customerName}!`;

    let cokeQty = Number(PARAMS.get("cokeSoda"));
    let pepsiQty = Number(PARAMS.get("pepsiSoda"));
    let payment = Number(PARAMS.get("money"));

    let cokeTotal = cokeQty * 20;
    let pepsiTotal = pepsiQty * 20;

    let total = cokeTotal + pepsiTotal;

    let result = "Hello " + customerName + "<br>";
    result += "Ari total cost mo: ₱" + total + "<br>";

    if (payment < total) {
        result += "Kulang tana kwarta mo! imo nlang na";
    } 
    else if (payment == total) {
        result += "way ka na change! ano gina hulat mo da?";
    } 
    else {
        result += "Ari change mo, b grateful: ₱" + (payment - total);
    }

    document.getElementById("result").innerHTML = result;
}
