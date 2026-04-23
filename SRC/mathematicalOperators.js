

//adition: +
console.log(1+1);//2
console.log('1'+1);//11
console.log('1'+'1');//11
console.log(10+"10"+10);//101010


//subtraction
console.log(1-'1');//0   ==>  1-1
console.log("5"-2);//3   ==>5-2
console.log("5"-"2");//3  ==>5-2
console.log(5-'hello');//NaN
console.log('hello'-10);//NaN
console.log('hello'-'hi');//NAN---Not a Number
console.log(10-"10"-10);//0-10=-10
console.log(10+"10"-10);//1010-10=1000


//multiplication
console.log(1*"1");//1*1=1
console.log(-1+"1"*1);//-1+1*1=0
console.log(1+"1"-2);//11-2=9



//division
console.log(10/'2');//5
console.log('10'/'2');//5
console.log(10+"10"/"2");//10+5=15 BODMAS rule



//unary plus: +
console.log("42"+5);//425
console.log(+"42"+5);//42+5=47


//unary negation
console.log(-"42"+5);//-42+5=-37



let billamount="1000";
console.log(Number.parseInt(billamount)+100);//1000+100=1100