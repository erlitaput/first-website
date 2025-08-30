const namaSaya = "Archen Ayden" ;
let usia = 18;

let biodata = document.getElementById('biodata')
console.log(biodata)

function generateBiodata() {
    let achenfamily;

    if(usia < 31 && usia > 17) {
        achenfamily = "dia anak tunggal"
    } else if (usia < 40 && usia > 30 ) {
        achenfamily = "dia mempunyai adik"
    } else if (usia < 18) {
        achenfamily= "dia tidak mempunyai adik" 
    }
    else {
        achenfamily = "dia mempunyai 2 adik"
    }
    return biodata.innerHTML = achenfamily;
}

console.log(namaSaya);
console.log(usia);

generateBiodata();