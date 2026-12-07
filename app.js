
//EJERCICIO 5
// let frutas=["manzana", "pera", "piña", "kiwi", "melocotón",
// "uva", "aguacate"];
// let frutafav=true;
// for(i=0;i<=8;i++){
// if(frutas[i] == "Cereza"){
//     frutafav=true;
// }
// else{
//    frutafav=false; 
// }
// }
// if(frutafav==true){
//     console.log("Cereza SI esta en la lista")
// }
// else(frutafav){
//     console.log("Cereza NO esta en la lista")
// }
//EJERCICIO 6
// let v=["Julio","Gonzalez","Martin"];
// for(i=1;i<=2;i++){
//     if(i===1 || i===2){
//         console.log("Es:"+v[i]);
//     }
// }
//EJERCICIO 7
// let suma=0;
// for(i=1;i<=101;i++){
//     if(i%2==0){
//         suma=suma+i;
//     }
// }
//     console.log("la suma de los numeros pares es: "+suma);
//EJERCICIO 8
// let numero=5;
// for(i=1;i<=10;i++){
//     resultado=numero*i;
//     console.log(numero + "*" + i + "=" + resultado);
// }
//EJERCICIO 9
// let frutas = ["manzana", "pera", "piña", "kiwi", "melocotón", "cereza",
// "uva", "aguacate"]
// for(i=0;i<=7;i++){
//     console.log(frutas[i]);
// }
//EJERCICIO 10
// let frutas = ["manzana", "pera", "piña", "kiwi", "melocotón", "cereza",
// "uva", "aguacate"]
// let i=0;
// while(i<=7){
//     for(i=0;i<=7;i++){
//     console.log(frutas[i]);
//     }
//     i=i++;
// }
//EJERCICIO 11
let v=["h","o","l","a"];
for(i=0;i<=3;i++){
    console.log(v[i]);
}
let estudiante=prompt("Cual es tu nombre:");
let creActiva=prompt("Tu credencial esta ACTIVA o INACTIVA?");
let deuda=prompt("Cuanto es tu deuda:");
if(creActiva=="ACTIVA" && deuda==0){
    console.log("ACCESO PERMITIDO");
}
else{
    console.log("ACCESO DENEGADO");
}
let a=prompt("Ingrese primer numero");
let b=prompt("Ingrese segundo numero");
let c=prompt("Ingrese tercer numero");
if((a+b)>c){
    if((a+c>b)){
        if((b+c)>a){
            console.log("Es posible construir un triangulo");
        }
        else{
            console.log("No es posible construir un triangulo");
        }
    }
}


