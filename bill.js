// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;
const bill = Number(billText);
const leftover = bill % friends;
const eachShare = (bill-leftover) / friends;
const isEvenFriends = friends % 2 === 0;
const canPay = wallet >= eachShare && bill > 0;
// Number("ten") აჩვენებს NaN-ს (Not a Number), რადგან სიტყვა "ten" რიცხვად ვერ გარდაიქმნება
console.log(Number("ten"));
console.log(`Total bill: ${bill}`);
console.log(`Each share: ${eachShare}`);
console.log(`Leftover: ${leftover}`);
console.log(`Is friends count even? ${isEvenFriends}`);
console.log(`Can pay the share? ${canPay}`);

