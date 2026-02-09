import './App.css'
import { useState } from 'react'
function App() {

  const [team, useTeam] = useState([])
  const [teamStrength, useTeamStrength] = useState(0)
  const [teamAgility, useTeamAgility] = useState(0)
  const [money, useMoney] = useState(100)
  const [zombieFighters, usezombieFighters] = useState([
  {
    id: 1,
    name: 'Survivor',
    price: 12,
    strength: 6,
    agility: 4,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/0c2d6b.png',
  },
  {
    id: 2,
    name: 'Scavenger',
    price: 10,
    strength: 5,
    agility: 5,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/033a16.png',
  },
  {
    id: 3,
    name: 'Shadow',
    price: 18,
    strength: 7,
    agility: 8,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/262c36.png',
  },
  {
    id: 4,
    name: 'Tracker',
    price: 14,
    strength: 7,
    agility: 6,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/3c1e70.png',
  },
  {
    id: 5,
    name: 'Sharpshooter',
    price: 20,
    strength: 6,
    agility: 8,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/4b2900.png',
  },
  {
    id: 6,
    name: 'Medic',
    price: 15,
    strength: 5,
    agility: 7,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5a1e02.png',
  },
  {
    id: 7,
    name: 'Engineer',
    price: 16,
    strength: 6,
    agility: 5,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5e103e.png',
  },
  {
    id: 8,
    name: 'Brawler',
    price: 11,
    strength: 8,
    agility: 3,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/67060c.png',
  },
  {
    id: 9,
    name: 'Infiltrator',
    price: 17,
    strength: 5,
    agility: 9,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/ac3220.png',
  },
  {
    id: 10,
    name: 'Leader',
    price: 22,
    strength: 7,
    agility: 6,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/e41f26.png',
  },
])



  function handleAddFighter(fighter) {
      if(money - fighter.price < 0)
        alert('You dont have enough money')

      else{

        const remainingFighters = zombieFighters.filter((oneFighter)=> fighter.id !== oneFighter.id)
        usezombieFighters(remainingFighters)
        useTeam([...team,fighter])
        useTeamStrength(teamStrength + fighter.strength)
        useTeamAgility(teamAgility + fighter.agility)
        useMoney(money - fighter.price)
        
      }
    
  }

  function handleRemoveFighter(fighter) {

    usezombieFighters([...zombieFighters, fighter])

    const result = team.filter((oneFighter)=> fighter.id !== oneFighter.id)

    
    useTeam(result)
    useTeamStrength(teamStrength - fighter.strength)
    useTeamAgility(teamAgility - fighter.agility)
    useMoney(money + fighter.price)
  }

  return (
    <>
      <div>

        <h1>Zombie Fighters</h1>

        <h3>Money: {money}</h3>
        <h3>Team Strength: {teamStrength}</h3>
        <h3>Team Agiliy: {teamAgility}</h3>
        <h3>Team: </h3>
        <p>{team.length !== 0 ? '' : 'Pick Fighters!'}</p>
        
        <div id='team'>
          {team.map((fighter)=>
            <li key={fighter.id}>
              <img src={fighter.img} alt="" />
              <ul><strong>{fighter.name}</strong></ul>
              <ul>Price: {fighter.price}</ul>
              <ul>Strength: {fighter.strength}</ul>
              <ul>Agility: {fighter.agility}</ul>
              <ul><button onClick={()=> handleRemoveFighter(fighter)}>Remove</button></ul>
            </li>
          )}
          </div>
        <h2>Fighters</h2>
        <div id='fighters'>
          {zombieFighters.map((fighter)=>
            <li key={fighter.id}>
              <img src={fighter.img} alt="" />
              <ul><strong>{fighter.name}</strong></ul>
              <ul>Price: {fighter.price}</ul>
              <ul>Strength: {fighter.strength}</ul>
              <ul>Agility: {fighter.agility}</ul>
              <ul><button onClick={()=> handleAddFighter(fighter)}>Add</button></ul>
            </li>
          )}
          </div>
      </div>
    </>
  )
}

export default App
