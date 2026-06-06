console.log("Merhaba")
console.log("Ramazan Talha ARITÜRK")

window.alert("Dikkat Mustafa Kemal ATATÜRK sitesine geldin.")

let x = 10;
x = 100;

console.log(x)

let a = 50

a = 150

const b = 100

const pi = 3.14

console.log(a)

console.log(b)

console.log(pi)

let sayi1 = 7

let sayi2 = "5"

console.log(sayi1 + sayi2)

let sayi3 = 10

let sayi4 = "6"

console.log(sayi3 - sayi4)

let sayi5 = 6

let sayi6 = "11"

console.log(sayi5 * sayi6)

console.log(typeof sayi6)

let puan = 0;

let ilerleme = 0;

function dogruCevap(button) {

    puan = puan + 10;

    ilerleme++;

    document.getElementById("score").innerText = puan;

    document.getElementById("bar").value = ilerleme;

    button.disabled = true;

}

function yanlisCevap(button) {

    puan = puan - 5;

    ilerleme++;

    document.getElementById("score").innerText = puan;

    document.getElementById("bar").value = ilerleme;

    button.style.backgroundColor = "red";

}

function sifirla() {

    puan = 0;

    ilerleme = 0;

    document.getElementById("score").innerText = puan;

    document.getElementById("bar").value = 0;
}