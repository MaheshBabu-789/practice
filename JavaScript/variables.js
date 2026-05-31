console.log(5=="5");//true
console.log(5==="5");//false
console.log(0==false);  //true
console.log(0===false); //false
console.log(null==undefined);//true
console.log(null===undefined);//false
console.log(NaN==NaN);//false
console.log(NaN===NaN);//false
console.log([]==false);//true
console.log([]===false);//false
console.log([1,2]== "1,2");//true
console.log([1,2]=== "1,2");//false
console.log({}=={});//false
console.log({}==="[object Object]");//false
console.log(typeof NaN);//"number"
console.log(typeof null);//"object"
console.log(typeof undefined);//"undefined"
console.log(typeof []);//"object"
console.log(typeof {});//"object"
console.log(typeof function(){});//"function"
console.log(typeof 42);//"number"
console.log(typeof "hello");//"string"
console.log(typeof true);//"boolean"
console.log(typeof Symbol("id"));//"symbol"
console.log(typeof BigInt(9007199254741991));//"bigint"
console.log(typeof new Date());//"object"
console.log(typeof /abc/);//"object"
console.log(typeof Math);//"object"
console.log(typeof JSON);//"object"

console.log(Object.prototype.toString.call(null));//"[object Null]"
console.log(Object.prototype.toString.call(undefined));//"[object Undefined]"
console.log(Object.prototype.toString.call([]));//"[object Array]"

console.log(Object.prototype.toString.call({}));//"[object Object]"
console.log(Object.prototype.toString.call(function(){}));//"[object Function]"
console.log(Object.prototype.toString.call(new Date()));//"[object Date]"
console.log(Object.prototype.toString.call(/abc/));//"[object RegExp]"
console.log(Object.prototype.toString.call(Math));//"[object Math]"
