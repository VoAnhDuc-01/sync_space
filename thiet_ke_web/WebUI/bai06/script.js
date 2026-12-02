//viet ham tim nghiem pt bac2
/*
var a=1;
var b=1;
console.log(a+b);
console.log("Hello world");
console.log("My name is Ann");

*/

function ptb2(a,b,c) 
{
  if (a===0) 
{
    if (b === 0) 
    {
      if (c === 0) console.log("phuong trinh vo so nghiem");
      else console.log("phuong trinh vo nghiem");
    } else console.log("phuong trinh bac nhat co nghiem: " + (-c/b));
    return;
  }

  d = b*b-4*a*c;

  if (d > 0) {
    x1 = (-b+Math.sqrt(d)) / (2*a);
     x2 = (-b-Math.sqrt(d)) / (2*a);
    console.log("phuong trinh co 2 nghiem phan biet: " + x1 + " va " + x2);
  } else if (d === 0) 
{
    x = -b/(2*a);
    console.log("phuong trinh co nghiem kep: " + x);
  } else console.log("phuong trinh vo nghiem");
}

ptb2(1, -3, 2);
ptb2(1, 2, -3);
ptb2(0, 2, -3);
ptb2(0, 0, -3);
ptb2(0, 2, 0);
ptb2(3, 4, 5);
