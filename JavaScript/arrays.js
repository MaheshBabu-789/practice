/*
length-->length of array
push-->add item at the end of array
pop-->remove item from the end of array
unshift-->add item at the beginning of array
shift-->remove item from the beginning of array
isArray-->check whether it is array or not
indexOf-->gives the index of item only for primitive data types not for objects
slice-->extract a section of an array and return a new array(start,end)
splice(index, deleteCount, newItem), del(1,1),insert(1,0,newItem),replace(1,1,newItem)
*/
const user=[{id:1,name:"Mahesh"},{id:2,name:"Babu"}];
console.log(user);
console.log(user[0].name);
console.log(user.length);
console.log(user[1]);
console.log(user.push({id:3,name:"ravi"}));
console.log(user);
console.log(user.pop());
console.log(user);
console.log(user.unshift([{id:0,name:"india"}]));
console.log(user);
console.log(user.shift());
console.log(user);  
console.log(Array.isArray(user));
const new_user=user.slice(0,2);
console.log(new_user);
console.log(user);