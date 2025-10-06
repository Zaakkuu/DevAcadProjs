//Used to create SPA (single page applications)
//Does this by creating its own DOM and chagning it really quick after a prompt
//Virtual DOM is rendered inside browser after being compiled 

// import { div } from "motion/react-client";

// const user = {
//   name: 'Hedy Lamarr',
//   imageUrl: 'https://i.imgur.com/yXOvdOSs.jpg',
//   imageSize: 90,
// };

// export default function Profile() {
//   return (
//     <>
//       <h1>{user.name}</h1>
//       <img
//         className="avatar"
//         src={user.imageUrl}
//         alt={'Photo of ' + user.name}
//         style={{
//           width: user.imageSize,
//           height: user.imageSize
//         }}
//       />
//     </>
//   );
// }

//USES HTML AND CSS !?
//RETURN IS THE START OF HTML AND {} ENABLES JAVASCRIPT
//DECLARE STYLING IN HTML TAGES <******** color = green>
import React from 'react'
import Merry from "./Merry.tsx"

function App (){ 
    const sigmas = [
        'mochi',
        'kippy',
        'funnyguy',
        'gf'
    ]
    return (
        <div>
        <h1> Hallo! Guten morgen!</h1>
        <p>YA!!! Meinen GUTEN TACHT!</p>
        {sigmas.map(sigmal => (
            <Merry key={sigmal} yourname={sigmal}/>
        ))}
        <Merry yourname="Sigmochi"/>
        </div>
    )
}
export default App