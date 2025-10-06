import Dog from './Dog.tsx';
import Subtitle from './Subtitle.tsx';


function App() {

  return (
    <div className="container">
      <Subtitle text="Canines using super-canine abilities for social good.!" />
      <Dog name="Renalla" breed="bull-terrier" superpower="Moon magic" />
      <Dog name="Radahn" breed="bulldog" superpower="Gravity Magic" />
      <Dog name="Ranni" breed="greyhound" superpower="Witch" />
      <Dog name="Rykard" breed="scottie" superpower="Elastic body" />
      <Dog name="Radagon" breed="hound" superpower="Invisibilty" />
      <Dog name="Rya" breed="dachshund" superpower="Turns into a snake" />
  </div>
  );
}

export default App;