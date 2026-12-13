let liczba = 0;

const wyswietlacz = document.querySelector('#licznik');
const przycisk = document.querySelector('#przycisk-piatka');

przycisk.addEventListener('click', function() {
    liczba++; 
    wyswietlacz.textContent = liczba; 
});