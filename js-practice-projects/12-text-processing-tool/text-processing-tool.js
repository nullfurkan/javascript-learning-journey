function kelimeDuzenle(text)
{
    const words= text.trim().split(/\s+/);
    let lengthest= words.reduce((enuzun, word) => word.length > enuzun.length ? word : enuzun);
    if(words.length > 3)
    {
        alert("Lütfen en fazla 3 kelime giriniz.");
        return false;
    }
    else
    {
        const cleanText2 = text.toLowerCase().trim().replace(/[^a-zA-ZçÇğĞıİöÖşŞüÜ ]/g, "");
        const sonuc = cleanText2.replace(/\b\w/g, harf => harf.toUpperCase());
        alert(`Output: ${sonuc}\nEn uzun kelime: ${lengthest} \n ${cleanText2.includes("javascript") ? "JS VAR" : ""} `);
        let looptry = prompt("Tekrar denemek ister misin?");
        if(looptry ===null) return true;
        else if(looptry.trim() === "" && !(looptry===null))
        {
            return false;
        }
    }
}
let userPrompt;
do
{
    userPrompt= prompt("Kelime/Cümle girniz");
    if(!(userPrompt===null) && userPrompt.length < 3)
    {
        alert("Lütfen en az 3 harfli 1 kelime giriniz.");
    }
}while(!userPrompt || userPrompt.trim()===""|| userPrompt.length < 3 || kelimeDuzenle(userPrompt)===false);

