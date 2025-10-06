    // function greet(name: string): string {
    //     return 'Welcome, ${name}! ';
    // }

    // let message: string = greet("Jeff");
    // console.log(message); 

    // let userInput: unknown = "hai";
    // let strLength: number = (userInput as string).length; //Telling ts "trust me bro its a number" Done by ("as string" line)
    // console.log(strLength)

  interface Cat {
    name: string;
    age: number;
    Cute: boolean;
  }

  let Kitty: Cat = { name: "mungo", age: 4, Cute: true};

    const Cats: Cat[] = [                    //specify variable are arrays with []
    { name: "Munchi", age: 28, Cute: false},
    { name: "King Mochi", age: 55, Cute: true} 
  ];
  console.log(Kitty)
  console.log(Cats)

  function catBag(Cats: Cat[], index: number): Cat {
    return Cats[index]
  }

  const firstCat = catBag(Cats, 1)
  console.log(firstCat)
  console.log(catBag(Cats))