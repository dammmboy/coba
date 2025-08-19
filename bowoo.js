var stc = document.getElementById("modal_stok").value;
if (stc == "") {
  document.getElementById("simpan1").style.display = "inline";
  document.getElementById("simpan2").style.display = "none";
}

var kode = [];
var nama = [];
var harga = [];
var satuan = [];
var kategori = [];
var stok = [];
var gambar = [];

var tampil = document.getElementById("data");

function showData() {
  tampil.innerHTML = "";

  for (i = 0; i < nama.length; i++) {
    nodata = i + 1;
    tampil.innerHTML +=
      "<tr>" +
      "<th>" +
      nodata +
      "</th>" +
      "<td>" +
      kode[i] +
      "</td>" +
      "<td>" +
      nama[i] +
      "</td>" +
      "<td>" +
      harga[i] +
      "</td>" +
      "<td>" +
      satuan[i] +
      "</td>" +
      "<td>" +
      kategori[i] +
      "</td>" +
      "<td id='stockshow" +
      nodata +
      "'>" +
      stok[i] +
      "</td>" +
      "<td>" +
      "<img src=" +
      gambar[i] +
      " class= 'pict' style='width: 100px; height: 100px;'>" +
      "</img>" +
      "</td>" +
      "<td>" +
      "<button class='btn btn-warning' style='margin-right: 10px' onclick='editdata(" +
      i +
      ")'>Edit</button>" +
      "<button class='btn btn-danger' onclick='hapus(" +
      i +
      ")'>Hapus</button>" +
      "</td>" +
      "</tr>";
    var stocks = document.getElementById("stockshow" + nodata + "");
    if (Number(stocks.innerHTML) < 5) {
      stocks.style.backgroundColor = "#e74c3c";
      stocks.style.color = "#fff";
    } else {
      stocks.style.backgroundColor = "";
      stocks.style.color = "";
    }
  }
}

showData();

function add() {
  kodebaru = document.getElementById("modal_kode").value;
  namabaru = document.getElementById("modal_nama").value;
  hargabaru = document.getElementById("modal_harga").value;
  satuanbaru = document.getElementById("modal_satuan").value;
  kategoribaru = document.getElementById("modal_kategori").value;
  stokbaru = document.getElementById("modal_stok").value;
  gambarbaru = document.getElementById("modal_gambar").value;

  kode.push(kodebaru);
  nama.push(namabaru);
  harga.push(hargabaru);
  satuan.push(satuanbaru);
  kategori.push(kategoribaru);
  stok.push(stokbaru);
  gambar.push(gambarbaru);
  document.getElementById("modal_kode").value = "";
  document.getElementById("modal_nama").value = "";
  document.getElementById("modal_harga").value = "";
  document.getElementById("modal_satuan").value = "";
  document.getElementById("modal_kategori").value = "";
  document.getElementById("modal_stok").value = "";
  document.getElementById("modal_gambar").value = "";
  showData();
}

function hapus(i) {
  kode.splice(i, 1);
  nama.splice(i, 1);
  harga.splice(i, 1);
  satuan.splice(i, 1);
  kategori.splice(i, 1);
  stok.splice(i, 1);
  gambar.splice(i, 1);

  showData();
}
var index = [];

function editdata(i) {
  document.getElementById("modal_kode").value = kode[i];
  document.getElementById("modal_nama").value = nama[i];
  document.getElementById("modal_harga").value = harga[i];
  document.getElementById("modal_satuan").value = satuan[i];
  document.getElementById("modal_kategori").value = kategori[i];
  document.getElementById("modal_stok").value = stok[i];
  document.getElementById("modal_gambar").value = gambar[i];
  document.getElementById("simpan1").style.display = "none";
  document.getElementById("simpan2").style.display = "inline";

  index.push(i); //menyiapkan indeks data yang sedang di edit
}

function datasimpan() {
  var simpankode = document.getElementById("modal_kode").value;
  var simpannama = document.getElementById("modal_nama").value;
  var simpanharga = document.getElementById("modal_harga").value;
  var simpansatuan = document.getElementById("modal_satuan").value;
  var simpankategori = document.getElementById("modal_kategori").value;
  var simpanstok = document.getElementById("modal_stok").value;
  var simpangambar = document.getElementById("modal_gambar").value;

  kode[index] = simpankode;
  nama[index] = simpannama;
  harga[index] = simpanharga;
  satuan[index] = simpansatuan;
  kategori[index] = simpankategori;
  stok[index] = simpanstok;
  gambar[index] = simpangambar;
  document.getElementById("modal_kode").value = "";
  document.getElementById("modal_nama").value = "";
  document.getElementById("modal_harga").value = "";
  document.getElementById("modal_satuan").value = "";
  document.getElementById("modal_kategori").value = "";
  document.getElementById("modal_stok").value = "";
  document.getElementById("modal_gambar").value = "";
  document.getElementById("simpan1").style.display = "inline";
  document.getElementById("simpan2").style.display = "none";

  showData();
  index.pop();
}
