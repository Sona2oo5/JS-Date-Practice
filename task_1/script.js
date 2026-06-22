function maasGununuTap(il, ay) {
    let maasGunu = new Date(il, ay, 15);
    
    let gunIndex = maasGunu.getDay();

    if (gunIndex === 0) { 
        maasGunu.setDate(maasGunu.getDate() - 2);
    } 
    else if (gunIndex === 6) { 
        maasGunu.setDate(maasGunu.getDate() - 1);
    }

    return maasGunu.toLocaleDateString("az-AZ");
}

console.log("Maaş günü: " + maasGununuTap(2026, 5));