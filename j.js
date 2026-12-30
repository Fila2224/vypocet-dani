
var Hruba_mzda = 50000;

const countries = {
    czechia: {
        socialEmployee: 0.071,
        healthEmployee: 0.045,
        socialEmployer: 0.248,
        healthEmployer: 0.09,
        taxThreshold: 146901,
        taxBasic: 0.15,
        taxHigher: 0.23,
        expenses: {
            "Sociální ochrana": 12.74,
            "Zdravotnictví": 8.70,
            "Ekonomické záležitosti": 5.27,
            "Státní správa": 4.49,
            "Školství": 4.37,
            "Policie a bezpečnost": 1.59,
            "Obrana": 1.26,
            "Kultura a rekreace": 1.22,
            "Bydlení a komunální služby": 0.84,
            "Životní prostředí": 0.82,
            "Úroky z dluhu": 1.2
        }
    },

    argentina: {
        socialEmployee: 0.14,
        healthEmployee: 0.03,
        socialEmployer: 0.18,
        healthEmployer: 0.06,
        taxThreshold: 2000000,
        taxBasic: 0.05,
        taxHigher: 0.35,
        expenses: {
            "Sociální ochrana": 35,
            "Zdravotnictví": 15,
            "Školství": 12,
            "Obrana": 5,
            "Bezpečnost": 8,
            "Státní správa": 10,
            "Ekonomické záležitosti": 10,
            "Ostatní": 5,
            "Úroky z dluhu": 7
        }
    },

    usa: {
        socialEmployee: 0.062,
        healthEmployee: 0.0145,
        socialEmployer: 0.062,
        healthEmployer: 0.0145,
        taxThreshold: 100000000,
        taxBasic: 0.10,
        taxHigher: 0.37,
        expenses: {
            "Sociální zabezpečení": 25,
            "Zdravotnictví": 25,
            "Obrana": 13,
            "Školství": 5,
            "Doprava": 5,
            "Státní správa": 5,
            "Úroky z dluhu": 10,
            "Ostatní": 12
        }
    },

    japan: {
        socialEmployee: 0.085,
        healthEmployee: 0.062,
        socialEmployer: 0.095,
        healthEmployer: 0.061,
        taxThreshold: 162500,
        taxBasic: 0.05,
        taxHigher: 0.45,
        expenses: {
            "Sociální ochrana": 33,
            "Zdravotnictví": 15,
            "Školství": 5,
            "Obrana": 3,
            "Veřejné práce": 6,
            "Státní správa": 6,
            "Úroky z dluhu": 25,
            "Ostatní": 7
        }
    },

    germany: {
        socialEmployee: 0.12,
        healthEmployee: 0.085,
        socialEmployer: 0.12,
        healthEmployer: 0.08,
        taxThreshold: 1029,
        taxBasic: 0.14,
        taxHigher: 0.42,
        expenses: {
            "Sociální ochrana": 40,
            "Zdravotnictví": 15,
            "Školství": 5,
            "Obrana": 4,
            "Doprava": 5,
            "Státní správa": 8,
            "Ekonomické záležitosti": 8,
            "Ostatní": 15,
            "Úroky z dluhu": 3
        }
    },

    switzerland: {
        socialEmployee: 0.064,
        healthEmployee: 0,
        socialEmployer: 0.064,
        healthEmployer: 0,
        taxThreshold: 100000000,
        taxBasic: 0.02,
        taxHigher: 0.11,
        expenses: {
            "Sociální ochrana": 35,
            "Zdravotnictví": 12,
            "Školství": 16,
            "Obrana": 4,
            "Doprava": 8,
            "Státní správa": 8,
            "Ekonomické záležitosti": 7,
            "Ostatní": 10,
            "Úroky z dluhu": 1
        }
    },

singapore: {
    socialEmployee: 0.20,
    healthEmployee: 0,
    socialEmployer: 0.17,
    healthEmployer: 0,
    taxThreshold: 100000000,
    taxBasic: 0.02,
    taxHigher: 0.24,
    expenses: {
        "Sociální ochrana": 25,
        "Zdravotnictví": 15,
        "Školství": 12,
        "Obrana": 10,
        "Doprava": 12,
        "Státní správa": 8,
        "Ekonomické záležitosti": 8,
        "Bydlení": 5,
        "Ostatní": 5,
        "Úroky z dluhu": 3
    }
},

hongkong: {
    socialEmployee: 0.05,
    healthEmployee: 0,
    socialEmployer: 0.05,
    healthEmployer: 0,
    taxThreshold: 100000000,
    taxBasic: 0.02,
    taxHigher: 0.17,
    expenses: {
        "Sociální ochrana": 25,
        "Zdravotnictví": 18,
        "Školství": 15,
        "Doprava": 12,
        "Bydlení": 10,
        "Státní správa": 8,
        "Bezpečnost": 5,
        "Ekonomické záležitosti": 4,
        "Ostatní": 3,
        "Úroky z dluhu": 2
    }
},

georgia: {
    socialEmployee: 0,
    healthEmployee: 0,
    socialEmployer: 0,
    healthEmployer: 0,
    taxThreshold: 100000000,
    taxBasic: 0.20,
    taxHigher: 0.20,
    expenses: {
        "Sociální ochrana": 30,
        "Zdravotnictví": 12,
        "Školství": 10,
        "Obrana": 8,
        "Bezpečnost": 10,
        "Státní správa": 10,
        "Doprava": 8,
        "Ekonomické záležitosti": 7,
        "Ostatní": 5,
        "Úroky z dluhu": 3
    }
},

estonia: {
    socialEmployee: 0.016,
    healthEmployee: 0,
    socialEmployer: 0.338,
    healthEmployer: 0,
    taxThreshold: 100000000,
    taxBasic: 0.22,
    taxHigher: 0.22,
    expenses: {
        "Sociální ochrana": 35,
        "Zdravotnictví": 13,
        "Školství": 12,
        "Obrana": 6,
        "Doprava": 8,
        "Státní správa": 8,
        "Ekonomické záležitosti": 8,
        "Bezpečnost": 5,
        "Ostatní": 5,
        "Úroky z dluhu": 1
    }
},

ireland: {
    socialEmployee: 0.04,
    healthEmployee: 0,
    socialEmployer: 0.11,
    healthEmployer: 0,
    taxThreshold: 100000000,
    taxBasic: 0.20,
    taxHigher: 0.40,
    expenses: {
        "Sociální ochrana": 30,
        "Zdravotnictví": 20,
        "Školství": 12,
        "Obrana": 3,
        "Doprava": 8,
        "Státní správa": 8,
        "Ekonomické záležitosti": 8,
        "Úroky z dluhu": 5,
        "Ostatní": 6
    }
},

newzealand: {
    socialEmployee: 0.03,
    healthEmployee: 0,
    socialEmployer: 0.03,
    healthEmployer: 0,
    taxThreshold: 100000000,
    taxBasic: 0.105,
    taxHigher: 0.39,
    expenses: {
        "Sociální ochrana": 35,
        "Zdravotnictví": 18,
        "Školství": 14,
        "Obrana": 4,
        "Doprava": 8,
        "Státní správa": 8,
        "Ekonomické záležitosti": 5,
        "Úroky z dluhu": 4,
        "Ostatní": 4
    }
},

uae: {
    socialEmployee: 0,
    healthEmployee: 0,
    socialEmployer: 0,
    healthEmployer: 0,
    taxThreshold: 100000000,
    taxBasic: 0,
    taxHigher: 0,
    expenses: {
        "Obrana": 20,
        "Bezpečnost": 15,
        "Doprava": 15,
        "Státní správa": 12,
        "Zdravotnictví": 12,
        "Školství": 10,
        "Ekonomické záležitosti": 10,
        "Sociální ochrana": 4,
        "Ostatní": 2,
        "Úroky z dluhu": 0
    }
},

panama: {
    socialEmployee: 0.0975,
    healthEmployee: 0.09,
    socialEmployer: 0.125,
    healthEmployer: 0.085,
    taxThreshold: 100000000,
    taxBasic: 0.15,
    taxHigher: 0.25,
    expenses: {
        "Sociální ochrana": 30,
        "Zdravotnictví": 20,
        "Školství": 12,
        "Doprava": 10,
        "Obrana": 3,
        "Bezpečnost": 8,
        "Státní správa": 8,
        "Ekonomické záležitosti": 5,
        "Ostatní": 4,
        "Úroky z dluhu": 4
    }
},

elsalvador: {
    socialEmployee: 0.03,
    healthEmployee: 0.03,
    socialEmployer: 0.075,
    healthEmployer: 0.075,
    taxThreshold: 100000000,
    taxBasic: 0.10,
    taxHigher: 0.30,
    expenses: {
        "Sociální ochrana": 25,
        "Zdravotnictví": 15,
        "Školství": 15,
        "Obrana": 10,
        "Bezpečnost": 12,
        "Doprava": 8,
        "Státní správa": 7,
        "Ekonomické záležitosti": 5,
        "Ostatní": 3,
        "Úroky z dluhu": 5
    }
},

liechtenstein: {
    socialEmployee: 0.065,
    healthEmployee: 0.04,
    socialEmployer: 0.065,
    healthEmployer: 0.04,
    taxThreshold: 100000000,
    taxBasic: 0.03,
    taxHigher: 0.08,
    expenses: {
        "Sociální ochrana": 30,
        "Zdravotnictví": 18,
        "Školství": 12,
        "Obrana": 2,
        "Doprava": 8,
        "Státní správa": 10,
        "Ekonomické záležitosti": 10,
        "Kultura": 5,
        "Ostatní": 5,
        "Úroky z dluhu": 1
    }
},

denmark: {
    socialEmployee: 0.08,
    healthEmployee: 0,
    socialEmployer: 0,
    healthEmployer: 0,
    taxThreshold: 100000000,
    taxBasic: 0.37,
    taxHigher: 0.55,
    expenses: {
        "Sociální ochrana": 38,
        "Zdravotnictví": 13,
        "Školství": 10,
        "Doprava": 7,
        "Státní správa": 8,
        "Ekonomické záležitosti": 7,
        "Obrana": 3,
        "Kultura": 5,
        "Ostatní": 9,
        "Úroky z dluhu": 2
    }
},

norway: {
    socialEmployee: 0.072,
    healthEmployee: 0,
    socialEmployer: 0.141,
    healthEmployer: 0,
    taxThreshold: 100000000,
    taxBasic: 0.22,
    taxHigher: 0.47,
    expenses: {
        "Sociální ochrana": 35,
        "Zdravotnictví": 15,
        "Školství": 10,
        "Doprava": 8,
        "Obrana": 4,
        "Státní správa": 8,
        "Ekonomické záležitosti": 7,
        "Kultura": 5,
        "Ostatní": 8,
        "Úroky z dluhu": 1
    }
},

sweden: {
    socialEmployee: 0.07,
    healthEmployee: 0,
    socialEmployer: 0.3142,
    healthEmployer: 0,
    taxThreshold: 100000000,
    taxBasic: 0.20,
    taxHigher: 0.52,
    expenses: {
        "Sociální ochrana": 35,
        "Zdravotnictví": 12,
        "Školství": 10,
        "Doprava": 7,
        "Obrana": 4,
        "Státní správa": 9,
        "Ekonomické záležitosti": 7,
        "Kultura": 5,
        "Ostatní": 11,
        "Úroky z dluhu": 2
    }
},

finland: {
    socialEmployee: 0.082,
    healthEmployee: 0,
    socialEmployer: 0.19,
    healthEmployer: 0,
    taxThreshold: 100000000,
    taxBasic: 0.12,
    taxHigher: 0.44,
    expenses: {
        "Sociální ochrana": 34,
        "Zdravotnictví": 13,
        "Školství": 11,
        "Doprava": 7,
        "Obrana": 4,
        "Státní správa": 9,
        "Ekonomické záležitosti": 8,
        "Kultura": 4,
        "Ostatní": 10,
        "Úroky z dluhu": 3
    }
},

iceland: {
    socialEmployee: 0.062,
    healthEmployee: 0,
    socialEmployer: 0.0694,
    healthEmployer: 0,
    taxThreshold: 100000000,
    taxBasic: 0.31,
    taxHigher: 0.46,
    expenses: {
        "Sociální ochrana": 30,
        "Zdravotnictví": 16,
        "Školství": 12,
        "Doprava": 8,
        "Obrana": 1,
        "Státní správa": 10,
        "Ekonomické záležitosti": 8,
        "Kultura": 6,
        "Ostatní": 9,
        "Úroky z dluhu": 2
    }
},

brazil: {
    socialEmployee: 0.11,
    healthEmployee: 0.03,
    socialEmployer: 0.20,
    healthEmployer: 0.05,
    taxThreshold: 100000000,
    taxBasic: 0.075,
    taxHigher: 0.275,
    expenses: {
        "Sociální ochrana": 32,
        "Zdravotnictví": 16,
        "Školství": 12,
        "Obrana": 5,
        "Bezpečnost": 8,
        "Doprava": 7,
        "Státní správa": 8,
        "Ekonomické záležitosti": 7,
        "Ostatní": 5,
        "Úroky z dluhu": 12
    }
},

chile: {
    socialEmployee: 0.07,
    healthEmployee: 0.07,
    socialEmployer: 0.02,
    healthEmployer: 0.07,
    taxThreshold: 100000000,
    taxBasic: 0.10,
    taxHigher: 0.35,
    expenses: {
        "Sociální ochrana": 30,
        "Zdravotnictví": 18,
        "Školství": 15,
        "Obrana": 5,
        "Bezpečnost": 8,
        "Doprava": 8,
        "Státní správa": 7,
        "Ekonomické záležitosti": 5,
        "Ostatní": 4,
        "Úroky z dluhu": 3
    }
},

colombia: {
    socialEmployee: 0.08,
    healthEmployee: 0.04,
    socialEmployer: 0.205,
    healthEmployer: 0.085,
    taxThreshold: 100000000,
    taxBasic: 0.19,
    taxHigher: 0.39,
    expenses: {
        "Sociální ochrana": 28,
        "Zdravotnictví": 18,
        "Školství": 14,
        "Obrana": 7,
        "Bezpečnost": 10,
        "Doprava": 7,
        "Státní správa": 8,
        "Ekonomické záležitosti": 5,
        "Ostatní": 3,
        "Úroky z dluhu": 6
    }
},

peru: {
    socialEmployee: 0.13,
    healthEmployee: 0,
    socialEmployer: 0.09,
    healthEmployer: 0,
    taxThreshold: 100000000,
    taxBasic: 0.08,
    taxHigher: 0.30,
    expenses: {
        "Sociální ochrana": 28,
        "Zdravotnictví": 17,
        "Školství": 15,
        "Obrana": 6,
        "Bezpečnost": 9,
        "Doprava": 8,
        "Státní správa": 8,
        "Ekonomické záležitosti": 6,
        "Ostatní": 3,
        "Úroky z dluhu": 3
    }
},

uruguay: {
    socialEmployee: 0.10,
    healthEmployee: 0.05,
    socialEmployer: 0.125,
    healthEmployer: 0.05,
    taxThreshold: 100000000,
    taxBasic: 0.10,
    taxHigher: 0.36,
    expenses: {
        "Sociální ochrana": 34,
        "Zdravotnictví": 16,
        "Školství": 12,
        "Obrana": 3,
        "Bezpečnost": 7,
        "Doprava": 7,
        "Státní správa": 8,
        "Ekonomické záležitosti": 6,
        "Ostatní": 7,
        "Úroky z dluhu": 5
    }
}

};

const countrySelect = document.getElementById("country");

var country = countrySelect.value;
let nastaveni = countries[country];

const posuvnik = document.getElementById("posuvnik");
const rangesetter = document.getElementById("mzda");
const naklady_na_zamestnance = document.getElementById("naklady_na_zamestnance");
const cista_mzda = document.getElementById("cista_mzda");
const celkove_odvody_statu = document.getElementById("celkove_odvody_statu");
const celkove_socialni_pojisteni = document.getElementById("socialni_pojisteni");
const celkove_zdravotni_pojisteni = document.getElementById("zdravotni_pojisteni");
const pomer = document.getElementById("pomer")

var Hranice_pro_zvysenou_dan = nastaveni.taxThreshold;

function cista_mzda_vypocet(mzda) {
    var socialni_pojisteni = mzda * nastaveni.socialEmployee;
    var zdravotni_pojisteni = mzda * nastaveni.healthEmployee;

    if (mzda >= Hranice_pro_zvysenou_dan) {
        var dan_z_prijmu =
            Hranice_pro_zvysenou_dan * nastaveni.taxBasic +
            (mzda - Hranice_pro_zvysenou_dan) * nastaveni.taxHigher;
    } else {
        dan_z_prijmu = mzda * nastaveni.taxBasic;
    }

    var cista_mzda = mzda - dan_z_prijmu - zdravotni_pojisteni - socialni_pojisteni;

    return [mzda, cista_mzda, dan_z_prijmu, zdravotni_pojisteni, socialni_pojisteni];
}

function cena_prace_vypocet(mzda) {
    var zdravotni_pojisteni = mzda * nastaveni.healthEmployer;
    var socialni_pojisteni = mzda * nastaveni.socialEmployer;
    var celkove_naklady = mzda + socialni_pojisteni + zdravotni_pojisteni;

    return [mzda, celkove_naklady, socialni_pojisteni, zdravotni_pojisteni];
}

function vypocetVydaju(odvody) {
    const vydajeStatu = nastaveni.expenses;
    const vydaje = {};

    for (const sektor in vydajeStatu) {
        vydaje[sektor] = odvody * (vydajeStatu[sektor] / 100);
    }

    return vydaje;
}

const ctx = document.getElementById("where_the_money_goes");

const mujGraf = new Chart(ctx, {
    type: "pie",
    data: {
        labels: Object.keys(nastaveni.expenses),
        datasets: [{
            data: [],
            backgroundColor: [
                "#3498db",
                "#2ecc71",
                "#f1c40f",
                "#9b59b6",
                "#e67e22",
                "#e74c3c",
                "#34495e",
                "#1abc9c",
                "#95a5a6",
                "#d35400"
            ],
            borderColor: "#ffffff",
            borderWidth: 2
        }]
    },
    options: {
        responsive: true,
        plugins: {
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return context.label + ": " +
                            Math.round(context.raw).toLocaleString("cs-CZ") + " Kč";
                    }
                }
            }
        }
    }
});

function aktualizace(mzda) {
    Hruba_mzda = Number(mzda);

    var zam_udaje = cista_mzda_vypocet(Hruba_mzda);
    var zam_soc = zam_udaje[4];
    var zam_zdr = zam_udaje[3];
    var zam_dan = zam_udaje[2];
    var zam_cis = zam_udaje[1];

    var zame_udaje = cena_prace_vypocet(Hruba_mzda);
    var zame_soc = zame_udaje[2];
    var zame_zdr = zame_udaje[3];
    var zame_cis = zame_udaje[1];

    var celkove_odvody_statu_num = zame_cis - zam_cis;

    celkove_odvody_statu.textContent =
        "Celkové peníze státu: " +
        Math.round(celkove_odvody_statu_num).toLocaleString("cs-CZ") + " Kč";

    cista_mzda.textContent =
        "Vaše odhadovaná čistá mzda: " +
        Math.round(zam_cis).toLocaleString("cs-CZ") + " Kč";

    naklady_na_zamestnance.textContent =
        "Náklady na zaměstnance: " +
        Math.round(zame_cis).toLocaleString("cs-CZ") + " Kč";

    celkove_socialni_pojisteni.textContent =
        "Celkové sociální pojištění: " +
        Math.round(zame_soc + zam_soc).toLocaleString("cs-CZ") + " Kč";

    celkove_zdravotni_pojisteni.textContent =
        "Celkové zdravotní pojištění: " +
        Math.round(zam_zdr + zame_zdr).toLocaleString("cs-CZ") + " Kč";
    pomer.textContent = "z vaší SUPER hrubé mzdy vám zbyde " + Math.round((zam_cis/zame_cis)*100)+"%"

    rangesetter.value = Hruba_mzda;
    posuvnik.value = Hruba_mzda;

    const noveVydaje = vypocetVydaju(celkove_odvody_statu_num);

    mujGraf.data.datasets[0].data = Object.values(noveVydaje);
    mujGraf.update();

    return [zam_soc, zam_zdr, zam_dan, zam_cis, zame_soc, zame_zdr, zame_cis];
}

// Změna země
countrySelect.addEventListener("change", function() {

    country = countrySelect.value;
    nastaveni = countries[country];

    Hranice_pro_zvysenou_dan = nastaveni.taxThreshold;

    mujGraf.data.labels = Object.keys(nastaveni.expenses);

    aktualizace(Number(rangesetter.value));
});

// Výchozí výpočet
aktualizace(50000);

rangesetter.addEventListener("input", function() {
    aktualizace(Number(rangesetter.value));
});

posuvnik.addEventListener("input", function() {
    aktualizace(Number(posuvnik.value));
});
