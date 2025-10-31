const div = document.createElement("div")
div.id= "div";
div.style.width="334px";
div.style.height="489px";
div.style.background="#1A1D1F";
div.style.display="flex";
div.style.flexDirection="column";




const label = document.createElement("label");
label.textContent = "Tilni tanlang:"; 
label.style.fontSize = "12px";
label.style.display="block";
label.style.justifyContent="start"
label.style.fontWeight = "500";
label.style.color = "#F7F9FA99"
label.style.marginLeft="25px";
label.style.marginBottom="10px"
label.style.marginTop="10px";
div.appendChild(label)




const select1 = document.createElement("select");
select1.id = "Selected";
const tillar = ["O'zbek", "Russian", "English"];

tillar.forEach(til => {
    const option = document.createElement("option");
    option.value = til.toLocaleLowerCase();
    option.textContent = til;
    select1.appendChild(option);
    select1.style.width="286px";
    select1.style.height="54px";
    select1.style.background="#15181A";
    select1.style.color="white";
    select1.style.borderRadius="8px";
    select1.style.border="1px solid #232627"
    select1.style.fontSize="18px";
    select1.style.fontWeight="500"
    select1.style.marginLeft="20px"

})
div.appendChild(select1)


const label2 = document.createElement("label");
label2.textContent = "Darajani tanlang: "; 
label2.style.fontSize = "12px";
label2.style.fontWeight = "500";
label2.style.color = "#F7F9FA99"
label2.style.marginLeft="25px";
label2.style.marginTop="24px"
label2.style.marginBottom="10px"
div.appendChild(label2)


const select2 = document.createElement("select");
select2.id="select2"
const darajalar= ["Oson", "O'rtacha", "Qiyin"];
darajalar.forEach(daraja => {
    const option = document.createElement("option");
    option.value = daraja.toLocaleLowerCase();
    option.textContent = daraja;
    select2.appendChild(option)
    select2.style.width="286px";
    select2.style.height="54px";
    select2.style.background="#15181A";
    select2.style.color="white";
    select2.style.borderRadius="8px";
    select2.style.border="1px solid #232627"
    select2.style.fontSize="18px";
    select2.style.fontWeight="500"
    select2.style.marginLeft="20px"
})
div.appendChild(select2);


const label3 = document.createElement("label");
label3.textContent="Kategoriya";
label3.style.fontSize="12px";
label3.style.fontWeight="500";
label3.style.color="#F7F9FA99"
label3.style.fontFamily="sansSerif";
label3.style.marginTop="24px";
label3.style.marginBottom="10px";
label3.style.marginLeft="25px"
div.appendChild(label3)


const select3 = document.createElement("select");
select3.id= "select3";
const kategoriyalar = ["Badiiy", "Ilmiy", "Amaliy"];
kategoriyalar.forEach(kategoriya => {
    const option = document.createElement("option");
    option.value = kategoriya.toLocaleLowerCase();
    option.textContent = kategoriya;
    select3.appendChild(option);
    select3.style.width="286px";
    select3.style.height="54px";
    select3.style.background="#15181A";
    select3.style.color="white";
    select3.style.borderRadius="8px";
    select3.style.border="1px solid #232627"
    select3.style.fontSize="18px";
    select3.style.fontWeight="500"
    select3.style.marginLeft="20px"   
})
div.appendChild(select3)


document.body.appendChild(div)
