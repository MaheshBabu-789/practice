/*map-->Take each item → transform it → return a NEW array”
filter-->"Return a NEW array with items that match the condition”
find-->"Return the FIRST item that matches the condition”
findIndex-->"Return the INDEX of the FIRST item that matches the condition”
some-->"Return TRUE if at least one item matches the condition”
every-->"Return TRUE if ALL items match the condition”
includes-->"Check if an array contains a specific item (for primitive data types)”
reduce-->"Reduce the array to a SINGLE value by applying a function”
*/
//simple example
const nums=[1,2,3,4,5]
const doubled=nums.map(n=>n*2);
console.log(doubled);

//example with objects
const users=[
    {id:1,name:"Mahesh",age:23},
    {id:2,name:"Babu",age:25}];
const names=users.map(u=>u.name);
console.log(names);

//update
const updatedusers=users.map(u=>u.id===2?{...u,age:26}:u);
console.log(updatedusers);

//filter
//numbers greater than 4
const above4=nums.filter(n=>n>4);
console.log(above4);

//remove user with id 1
const remusers=users.filter(u=>u.id!==1);
console.log(remusers);

//users with 'a' in their name
const result=users.filter(u=>u.name.includes("a"));
console.log(result);

//find->return the first item that matches the condition
const user=users.find(u=>u.id===2);
console.log(user);

//if no match found returns undefined
const user2=users.find(u=>u.id===99);
console.log(user2);

//findIndex->return the index of first item that matches the condition
const index=users.findIndex(u=>u.id===2);
console.log(index);

//if no match found returns -1
const index2=users.findIndex(u=>u.id===99);
console.log(index2);

//some->returns true if at least one item matches the condition
const hasTeenager=users.some(u=>u.age>=13 && u.age<=19);
console.log(hasTeenager);

//every->returns true if all items match the condition
const allAdults=users.every(u=>u.age>=18);
console.log(allAdults);

//includes->checks if an array contains a specific item (for primitive data types)
const arr=[1,2,3,4,5];
console.log(arr.includes(3));
console.log(arr.includes(6));

//reduce->reduce the array to a single value by applying a function
const sum=arr.reduce((accumulator,currentValue)=>accumulator+currentValue,0);
console.log(sum);
const product=arr.reduce((accumulator,currentValue)=>accumulator*currentValue,1);
console.log(product);

//complex example->calculate total age of users
const totalAge=users.reduce((total,user)=>total+user.age,0);
console.log(totalAge);
//arrays.js