var ecran = document.getElementById("ecran");
var un = document.getElementById("un");
var deux = document.getElementById("deux");
var trois = document.getElementById("trois");
var quatre = document.getElementById("quatre");
var cinq = document.getElementById("cinq");
var six = document.getElementById("six");
var sept = document.getElementById("sept");
var huit = document.getElementById("huit");
var neuf = document.getElementById("neuf");
var zero = document.getElementById("zero");
var clean = document.getElementById("clean");
var diviser = document.getElementById("diviser");
var moins = document.getElementById("moins");
var plus = document.getElementById("plus");
var fois = document.getElementById("fois");
var egal = document.getElementById("egal");
var inferieur = document.getElementById("inferieur");
var superieur = document.getElementById("superieur");
var point = document.getElementById("point");
const operateurs = ["+","-","*","/"]
const chiffres = [0,1,2,3,4,5,6,7,8,9]

un.addEventListener("click", () => {
    ecran.textContent= ecran.textContent+"1";
})

deux.addEventListener("click", () => {
    ecran.textContent= ecran.textContent+"2";
})

trois.addEventListener("click", () => {
    ecran.textContent= ecran.textContent+"3";
})

quatre.addEventListener("click", () => {
    ecran.textContent= ecran.textContent+"4";
})

cinq.addEventListener("click", () => {
    ecran.textContent= ecran.textContent+"5";
})

six.addEventListener("click", () => {
    ecran.textContent= ecran.textContent+"6";
})

sept.addEventListener("click", () => {
    ecran.textContent= ecran.textContent+"7";
})

huit.addEventListener("click", () => {
    ecran.textContent= ecran.textContent+"8";
})

neuf.addEventListener("click", () => {
    ecran.textContent= ecran.textContent+"9";
})

zero.addEventListener("click", () => {
    ecran.textContent= ecran.textContent+"0";
})

clean.addEventListener("click", () => {
    ecran.textContent= "";
})

inferieur.addEventListener("click", () => {
    ecran.textContent= ecran.textContent+"(";
})

superieur.addEventListener("click", () => {
    ecran.textContent= ecran.textContent+")";
})

diviser.addEventListener("click", () => {
    if(operateurs.includes(ecran.textContent.at(-1))){
        ecran.textContent= ecran.textContent.slice(0,-1)+"/";
    }
    else{
         ecran.textContent= ecran.textContent+"/";
    }
})

moins.addEventListener("click", () => {
     if(operateurs.includes(ecran.textContent.at(-1))){
        ecran.textContent= ecran.textContent.slice(0,-1)+"-";
    }
    else{
         ecran.textContent= ecran.textContent+"-";
    }
})

plus.addEventListener("click", () => {
     if(operateurs.includes(ecran.textContent.at(-1))){
        ecran.textContent= ecran.textContent.slice(0,-1)+"+";
    }
    else{
         ecran.textContent= ecran.textContent+"+";
    }
})

fois.addEventListener("click", () => {
     if(operateurs.includes(ecran.textContent.at(-1))){
        ecran.textContent= ecran.textContent.slice(0,-1)+"*";
    }
    else{
         ecran.textContent= ecran.textContent+"*";
    }
})

point.addEventListener("click", () => {
    ecran.textContent= ecran.textContent+".";
})

egal.addEventListener("click", () => {
    ecran.textContent= ecran.textContent+"=";
})