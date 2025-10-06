import express from 'express'
import * as Path from 'node:path'


const server = express()

//   server.get('/compliment', (req, res) => {
//     res.json("What a fancy blazer~")
//   })
//res.json returns "What a fancy blazer~"
//res.send reutrns What a fancy blazer~


  server.get('/compliment', (req, res) => {
    res.json({
  category: 'fashion',
  powerLevel: 10,
  text: 'What a fancy blazer~'
  })
})

//return: {"category":"fashion","powerLevel":10,"text":"What a fancy blazer~"}

// server.get ('/secret', (req, res) => {
//     res.sendFile(Path.resolve('./server/secrets.txt'))
// })

//returns the truth "Secret #1: Mochi the cat cries like a baby if you are 2 minutes late to his feeding time"

// server.get ('/secret', (req, res) => {
//     res.sendFile(Path.resolve('./server/secrets.json'))
// })

//returns my deepest, darkets array of strings

// server.get('/secrets', (req, res) => {
//     const type = req.query.type
//     if (type === 'mystical') {
//       res.sendFile(Path.resolve('./server/mystical-secrets.json'))
//     } else if (type === 'kitchen') {
//       res.sendFile(Path.resolve('./server/kitchen-secrets.json'))
//     } else {
//       res.sendFile(Path.resolve('./server/secrets.json'))
//     }
//   })

//returns many mystical secrets and kitchen advice

// server.get('/secrets/:type', (req, res) => {
//     const { type } = req.params
//     switchconst compliment ='Hey ${name}, you dont look ${age} at all(not implying that looking older is worse)! ${isTall ? 'What a big fella!' : 'What a short king!'}` (type) {
//       case 'mystical':
//         res.sendFile(Path.resolve('./server/mystical-secrets.json'))
//         break
//       case 'kitchen':
//         res.sendFile(Path.resolve('./server/kitchen-secrets.json'))
//         break
//         case 'lizards':
//         res.sendStatus(404)
//         break
//         default:
//           res.sendStatus(404)
//     }
//   })

  //All return the right file and lizards gives 404


server.use(express.json())
  server.post('/compliment-me', (req, res) => {
    const { name, age, heightM} = req.body

      const isTall = heightM > 1.8288

      
    const complimentME = `Hey ${name}, you don't look ${age} at all (not implying that looking older is worse)! ${isTall ? 'What a big fella!' : 'What a short king!'}`

res.json({
    message: complimentME,
    sincerity: 0.75
  })
})
//returns {"message":"Hey Zach, you don't look 20 at all (not implying that looking older is worse)! What a short king!","sincerity":0.75}

export default server
