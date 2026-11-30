
function converterIPv4() {
    let ip = [], resultado = document.getElementById("resultadoIPv4");
    let mascara = document.getElementById("mascaraIPv4").value;

    for (let i = 1; i <= 4; i++)
        ip.push(document.getElementById("ipv4_" + i).value);

    if (ip.some(n => n === "" || isNaN(n) || n < 0 || n > 255 || !Number.isInteger(Number(n))) ||
        mascara === "" || mascara < 1 || mascara > 32) {
        resultado.innerText = "Dados inválidos.";
        return;
    }

    ip = ip.map(Number);

    let binario = ip.map(n => n.toString(2).padStart(8, "0")).join(".");
    let primeiro = ip[0];

    let classe = primeiro >= 1 && primeiro <= 126 ? "A" :
        primeiro <= 191 && primeiro >= 128 ? "B" :
        primeiro <= 223 && primeiro >= 192 ? "C" :
        primeiro <= 239 && primeiro >= 224 ? "D" :
        primeiro >= 240 ? "E" : "Reservado";

    let bits = "1".repeat(mascara) + "0".repeat(32 - mascara);
    let mascaraDecimal = [];

    for (let i = 0; i < 32; i += 8)
        mascaraDecimal.push(parseInt(bits.substring(i, i + 8), 2));

    resultado.innerHTML = `
        <br><strong>Binário:</strong><br>${binario}<br><br>
        <strong>Classe:</strong> ${classe}<br><br>
        <strong>Máscara:</strong> ${mascaraDecimal.join(".")} (/${mascara})<br><br>
    `;
}


function converterIPv6() {
    let ip = [], resultado = document.getElementById("resultadoIPv6");
    let mascara = document.getElementById("mascaraIPv6").value;

    for (let i = 1; i <= 8; i++)
        ip.push(document.getElementById("ipv6_" + i).value);

    if (ip.some(n => !/^[0-9a-fA-F]{1,4}$/.test(n)) ||
        mascara === "" || mascara < 0 || mascara > 128) {
        resultado.innerText = "Dados inválidos.";
        return;
    }

    let binario = ip.map(n => parseInt(n, 16).toString(2).padStart(16, "0")).join(":");
    let bits = "1".repeat(mascara) + "0".repeat(128 - mascara);
    let mascaraBinaria = [], mascaraHexadecimal = [];

    for (let i = 0; i < 128; i += 16) {
        let grupo = bits.substring(i, i + 16);

        mascaraBinaria.push(grupo);
        mascaraHexadecimal.push(parseInt(grupo, 2).toString(16).padStart(4, "0").toUpperCase());
    }

    resultado.innerHTML = `
        <br><strong>Binário:</strong><br>${binario}<br><br>
        <strong>Máscara:</strong> /${mascara}<br><br>
        <strong>Máscara hexadecimal:</strong><br>${mascaraHexadecimal.join(":")}<br><br>
        <strong>Máscara binária:</strong><br>${mascaraBinaria.join(":")}<br><br>
    `;
}
