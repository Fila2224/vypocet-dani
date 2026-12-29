var Hruba_mzda = 50000
const posuvnik = document.getElementById("posuvnik")
const rangesetter = document.getElementById("mzda")
const naklady_na_zamestnance = document.getElementById("naklady_na_zamestnance")
const cista_mzda = document.getElementById("cista_mzda")
const celkove_odvody_statu = document.getElementById("celkove_odvody_statu")
var  Hranice_pro_zvysenou_dan = 146901

function cista_mzda_vypocet(mzda){
    var socialni_pojisteni = mzda*0.071
    var zdravotni_pojisteni = mzda*0.045
    if (mzda >= Hranice_pro_zvysenou_dan){
        var  dan_z_prijmu = Hranice_pro_zvysenou_dan*0.15 + (mzda-Hranice_pro_zvysenou_dan)*0.23
    }
    else{
        dan_z_prijmu = mzda*0.15
    }
    var cista_mzda = mzda-dan_z_prijmu-zdravotni_pojisteni-socialni_pojisteni
    return([mzda,cista_mzda,dan_z_prijmu,zdravotni_pojisteni,socialni_pojisteni])
}
function cena_prace_vypocet(mzda){
    var zdravotni_pojisteni = mzda*0.09
    var socialni_pojisteni = mzda*0.248
    var celkove_naklady = mzda+socialni_pojisteni+zdravotni_pojisteni
    return([mzda,celkove_naklady,socialni_pojisteni,zdravotni_pojisteni])
}
function aktualizace(mzda){
    Hruba_mzda = Number(rangesetter.value)
    var zam_udaje = cista_mzda_vypocet(mzda)
    var zam_soc = zam_udaje[4]
    var zam_zdr = zam_udaje[3]
    var zam_dan = zam_udaje[2]
    var zam_cis = zam_udaje[1]
    var  zame_udaje = cena_prace_vypocet(mzda)
    var zame_soc =  zame_udaje[2]
    var zame_zdr = zame_udaje[3]
    var zame_cis = zame_udaje[1]
    var celkove_odvody_statu_num = Number(zame_cis) - Number(zam_cis)
    celkove_odvody_statu.textContent ="celkove penize jenz od vas ma stat: "+ Math.round(Number(celkove_odvody_statu_num))+"kč"
    cista_mzda.textContent ="vase odhadovana cista mzda cini: "+ Math.round(Number(zam_cis))+"kč"
    naklady_na_zamestnance.textContent = "naklady na zamestnance cini: "+  Math.round(Number(zame_cis))+"kč"
    rangesetter.value = mzda
    posuvnik.value = mzda
    return([zam_soc,zam_zdr,zam_dan,zam_cis,zame_soc,zame_zdr,zame_cis])
}
aktualizace(50000)
rangesetter.addEventListener("input",function(){aktualizace(Number(rangesetter.value))})
posuvnik.addEventListener("input",function(){
    aktualizace(Number(posuvnik.value))
})