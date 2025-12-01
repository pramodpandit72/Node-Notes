
// function fact(n) {
//     var a=1;
//      for (var i = 1; i <= n; i++) {
//         a=a*i;
//     }
// }
// console.log(fact(4));


function fact(n) {
    if(n===0){
        return 1;
    }else{
        let a=1;
        for(i=1;i<=n;i++){
            a=a*i;
        }
        return a;
    }
}
console.log(fact(4));


