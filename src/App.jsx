import './App.css';
import recipies from './recipies.json';
import ReciteList from './components/ReciteList/ReciteList';
import Section from './components/Section/Section';
import Title from './components/Title/Title';
console.log(recipies);


function App() {
  const text = "Favorite dishes:";

  return (
    <>
      <Section>
        <Title heading={text}></Title>
        <ReciteList food={recipies}/>
      </Section>
    </>
  )
}

export default App
