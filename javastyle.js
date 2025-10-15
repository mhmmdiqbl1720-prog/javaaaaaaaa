document.addEventListener('DOMContentLoaded', function() {

const judul = document.getElementById('judulUtama');
    judul.style.color = 'black';
    judul.style.textAlign = 'center';
    judul.style.textTransform = 'uppercase';

const paragraf = document.getElementById('paragrafPertama');
    paragraf.style.fontSize = '18px';
    paragraf.style.lineHeight = '1.6';

const kotak = document.getElementById('kotakKonten');
    kotak.style.backgroundColor = '#da3a3aff';
    kotak.style.padding = '20px';
    kotak.style.border = '2px solid #da3a3aff';

const tombol = document.getElementById('tombolAksi');
    tombol.style.backgroundColor = 'red';
    tombol.style.color = 'pink';
    tombol.style.padding = '10px 15px';
    tombol.style.border = 'none';
    tombol.style.cursor = 'pointer';

const input = document.getElementById('inputTeks');
    input.style.width = '300px';
    input.style.padding = '8px';
    input.style.border = '1px solid blue';

});