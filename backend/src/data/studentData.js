export const students =[
    {id: 1, name:"Aakash", course:"computing"},
    {id: 2, name:"Rahul", course:"computing"},
    {id: 3, name:"Karun", course:"computing"},
    {id: 4, name:"Dipesh", course:"computing"},
    {id: 5, name:"Mike", course:"computing"},
];
let nxtId=5;

export function generateId(){
    return nxtId++;
}