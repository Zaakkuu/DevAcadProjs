interface Props {
  name: string
  breed: string
  superpower: string
}

function Dog(prop: Props) {
  const breedImage = `./images/${prop.breed}.png`;
  return (
    <div className="dog-wrapper">
      <div className="dog">
        <div className="dog-name-plate">
          <span className="dog-name">{prop.name}</span>
          <span className="dog-breed">{prop.breed}</span>
        </div>
        <span className="dog-superpower">{prop.superpower}</span>
        <img className="dog-pics" src={breedImage}></img>
      </div>
    </div>
  )
}

export default Dog