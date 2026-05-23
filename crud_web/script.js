let dataBarang = JSON.parse(localStorage.getItem("dataBarang")) || []; 
  
const formBarang = document.getElementById("formBarang"); 
const tabelBarang = document.getElementById("tabelBarang"); 
const formKategori = document.getElementById("formKategori");
const namaBarang = document.getElementById("namaBarang"); 
const hargaBarang = document.getElementById("hargaBarang"); 
const stokBarang = document.getElementById("stokBarang"); 
const indexBarang = document.getElementById("indexBarang"); 
const btnSimpan = document.getElementById("btnSimpan"); 
  
function tampilkanBarang() { 
    tabelBarang.innerHTML = ""; 
  
    if (dataBarang.length === 0) { 
        tabelBarang.innerHTML = ` 
            <tr> 
                <td colspan="5">Belum ada data barang</td> 
            </tr> 
        `; 
        return; 
    } 
  
    dataBarang.forEach(function(barang, index) { 
        tabelBarang.innerHTML += ` 
            <tr> 
                <td>${index + 1}</td> 
                <td>${barang.nama}</td>
                <td>${barang.kategori}</td> 
                <td>Rp ${Number(barang.harga).toLocaleString("id-ID")}</td> 
                <td>${barang.stok}</td> 
                <td> 
                    <button class="btn-edit" onclick="editBarang(${index})">Edit</button> 
                    <button class="btn-hapus" onclick="hapusBarang(${index})">Hapus</button> 
                </td> 
            </tr> 
        `; 
    }); 
} 
  
function simpanKeLocalStorage() { 
    localStorage.setItem("dataBarang", JSON.stringify(dataBarang)); 
} 
  
formBarang.addEventListener("submit", function(event) { 
    event.preventDefault(); 
  
    if (namaBarang.value === "" || formKategori.value === "" || hargaBarang.value === "" || stokBarang.value === "") { 
        alert("Semua data harus diisi!"); 
        return; 
    } 
  
    const barang = { 
        nama: namaBarang.value,
        kategori: formKategori.value, 
        harga: hargaBarang.value, 
        stok: stokBarang.value 
    }; 
  
    if (indexBarang.value === "") { 
        dataBarang.push(barang); 
        alert("Data barang berhasil ditambahkan!"); 
    } else { 
        dataBarang[parseInt(indexBarang.value)] = barang; 
        alert("Data barang berhasil diperbarui!"); 
    } 
  
    simpanKeLocalStorage(); 
    tampilkanBarang(); 
    resetForm(); 
}); 
  
function editBarang(index) { 
    namaBarang.value = dataBarang[index].nama;
    formKategori.value = dataBarang[index].kategori 
    hargaBarang.value = dataBarang[index].harga;
    stokBarang.value = dataBarang[index].stok; 
    indexBarang.value = index; 
    btnSimpan.textContent = "Update"; 
    formBarang.scrollIntoView({ behavior: "smooth" }); 
    namaBarang.focus();
}

function hapusBarang(index) { 
    const konfirmasi = confirm("Apakah Anda yakin ingin menghapus data ini?"); 
    if (konfirmasi) { 
        dataBarang.splice(index, 1); 
        simpanKeLocalStorage(); 
        tampilkanBarang(); 
        alert("Data barang berhasil dihapus!"); 
    } 
} 
function resetForm() { 
    namaBarang.value = "";
    formKategori.value = ""; 
    hargaBarang.value = ""; 
    stokBarang.value = ""; 
    indexBarang.value = ""; 
    btnSimpan.textContent = "Simpan"; 
}

tampilkanBarang();