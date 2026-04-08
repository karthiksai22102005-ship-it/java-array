var nos=[10,20,30,40,50];
var val=["java","python","javascript"];
var arr=[10,"java",20,"python",30,"javascript"];
console.log(nos);
console.log(val);
console.log(nos.length);
console.log(val.length);
nos.push(60);
nos.unshift(55);
nos.pop(30);
nos.shift(50);
console.log(nos);
console.log(nos.length);
console.log(nos.indexOf(30));
console.log(nos.unshift(5));
console.log(nos);
for (var i=0;i<nos.length;i++){
    console.log(nos[i]);
}
for (let nos of val){
    console.log(val);
}
arr.forEach((val,nos)=> {
    console.log(val,nos);
});
var nos=nos.map((val)=>{
    return val*2;
});
console.log(nos);
var filterNos=nos.filter((val)=>{
    return val>50;
});
console.log(filterNos);
var reduceNos=nos.reduce((acc,val)=>{
    return acc+val;
});
console.log(reduceNos); 
var name1="karthik";
var city="  bangalore  silicon valley ";
var msg="welcome to mern language training";
console.log(name1.toUpperCase());
console.log(city.toLowerCase());
console.log(msg.length);
console.log(msg.includes("mern"));
console.log(msg.slice(2,10));
console.log(msg.replace("mern","full stack development"));
console.log(msg.replaceAll(" ","-"));
console.log(msg.split(" "));
console.log(city.trim());
console.log(city.trimStart());
console.log(city.trimEnd()); 
var person = {
    name:"karthik",
    age:"25",
    city:"bangalore",
    student:"ramachandra",
}
console.log(person);
console.log(person.name);
console.log(person.age);
console.log(person.city);
console.log(person.student);
person['area'] = "silicon valley";
console.log(person);
var person2={
    name:"karthik",
    age:"25",
    city:"bangalore",
    student:"ramachandra",
    person3:{
        name:"sai",
        age:"30",
        city:"hyderabad",
        student:"ramesh"

 }
}
console.log(person2);
console.log(person2[0]);
console.log(person2.person3);
var students=[
    {
        rollNo:1,
        name:"karthik",
        age:"25",
    },{
        rollNo:2,
        name:"sai",
        age:"30",
    },{
        rollNo:3,
        name:"ramesh",
        age:"35",
    }
];
console.log(students);