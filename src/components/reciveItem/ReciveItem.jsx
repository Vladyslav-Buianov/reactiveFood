function ReciveItem({arr}) {
  return (
    <li>
      <h2>{arr.name}</h2>
      <p>{arr.time}</p>
      <p>{arr.servings}</p>
      <p>{arr.calories}</p>
      <p>{arr.difficulty}</p>
      <img width="300" src={arr.image} alt={arr.name} />
    </li>
  );
}

export default ReciveItem;
