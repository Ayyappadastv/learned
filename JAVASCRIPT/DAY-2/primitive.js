//primitive and non-primitive data types

//primitive-immutable
let courseName = 'JS';
console.log(courseName[0])


//non-primitive-mutable
const lang = ['malayalam', 'tamil', 'english']
console.log(lang[1])

lang[1]='hindi'
console.log(lang[1])
console.log(lang)


let num1=21
let num2=22

if(num1==num2){
    console.log("equal")
}else{
    console.log("not-equal")
}