import ReciveItem from "../reciveItem/ReciveItem";

function ReciteList({food}) {
    return(
        <ul>
            {food.map((array)=> {
                return(
                    <ReciveItem arr={array} key={array.name}/>

                    // <li key={name}>
                    //     <h2>{name}</h2>
                    //     <p>Cooking time: {time}</p>
                    //     <p>Servings: {servings}</p>
                    //     <p>Calories: {calories}</p>
                    //     <p>Difficulty: {difficulty} stars</p>
                    //     <img width="500px" src={image} alt={name} />
                    // </li>
                )
            })}
        </ul>
    )
}

export default ReciteList;