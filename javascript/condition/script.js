// condition question practise

     // grade logic question
// 1.// Write a program that prints A, B, C, D, or Fail based on marks;
//    let marks= Number(prompt("enter the marks"));
//          if(marks>=80 && marks<=90){
//             console.log("Grade A");
            
//          }
//          else if(marks>=70 && marks<80){
//           console.log("Grade B");
//         }

//     else if(marks>=50 && marks<70){
//         console.log("Grade C");
        
//     }
//     else if(marks<50){
//         console.log("Fail");
        
//     }
//     else{
//         console.log("Invalid ");
        
//     }


// rock paper seciros
// 2. Given player1 and player2's choice, print winner or draw;
    


 // logined msg loic 


//  let logined=false;
//  let admin=true;


//  if(logined===true && admin===true){
//     alert("welcome to instagram")
//  }
//  else if ( logined=true) {
//         alert("ok no problem but next time plz admin your account")
//  }
//  alert("not allowed");

  // use this prompt;



        //   let login= prompt("enter the yes or no if you login or not in small");
        //   let admin= prompt("enter the yes or no if you admin or not in small");

        // if((login==="yes" && admin==="yes") || (login==="Yes" && admin==="Yes") )  {
        //     alert("welcome to profile");
        // } 

        // else if( (login==="yes") || (login==="Yes")){
        //     alert("welcomr to profile.....")
        // }
        // else{
        //     alert("Not allowed");
        // }


      //WEATHER ADVICE
// Use switch-case to print what to wear

// let weather = "winter";



//     if(weather==="rainy"){
//         alert("Wear a Raincoat☔");
//     }
//     else if(weather==="summer"){
//         alert("Wear a Shirt 👚")
//     }
//     else{
//         alert("Wear a Sweater 🥼")
//     }




// Age checker  using  early return pattern
// Return "Kid", "Teen", "Adult", or "Senior"




      function Agecheck(Age){
          if(Age<=10) return "kids";
          if(Age>=50) return "older man";
          if(Age>=11 && Age<=20) return "Adult";
           return "invlaid age";
      }
     console.log( Agecheck(4));


