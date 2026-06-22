function gunFerqiniTap(tarix1, tarix2) {
    let ms1 = tarix1.getTime();
    let ms2 = tarix2.getTime();

    let ferqMs = Math.abs(ms2 - ms1);

    let birGunMs = 1000 * 60 * 60 * 24;
    
    return Math.floor(ferqMs / birGunMs);
}

let baslangic = new Date(2026, 5, 1); 
let bitis = new Date(2026, 5, 20); 

console.log("Aradakı gün sayı: " + gunFerqiniTap(baslangic, bitis)); 