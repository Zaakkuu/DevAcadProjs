import { log } from 'console';
import { IfAuthenticated, IfNotAuthenticated } from './Authenticated.tsx'
import { NavGroup, NavButton } from './Styled.tsx'
import { useAuth0 } from '@auth0/auth0-react';

function Nav() {
  const { logout, loginWithRedirect, user } = useAuth0() 
  // TODO: call the useAuth0 hook and destructure user, logout, and loginWithRedirect
  // TODO: replace placeholder user object with the one from auth0


  const handleSignOut = () => {
    return logout () 
    console.log('sign out')
  }

  const handleSignIn = () => {
    return loginWithRedirect ()
    console.log('sign in')
  }
const Pclick = () => {
  console.log( `${user?.iamge}`)
}

  return (
    <>
      <NavGroup>
        <IfAuthenticated>
          <NavButton onClick={handleSignOut}>Sign out</NavButton>
          {user && <p>Signed in as: {user?.nickname}</p>}
          <img src={user?.picture} alt='Pfp'></img>
        </IfAuthenticated>
        <IfNotAuthenticated>
          <NavButton onClick={handleSignIn}>Sign in</NavButton>
        </IfNotAuthenticated>
      </NavGroup>
      <h1>Fruit FTW!</h1>
      <button onClick={Pclick}>test</button>
    </>
  )
}

export default Nav
