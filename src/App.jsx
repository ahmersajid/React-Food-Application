import { useState } from 'react'
import './App.css'
import HeadingComponent from './Components/HeadingComponents';
import FoodList from './Components/FoodList';
import FooterComponents from './Components/FooterComponents';


function App() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div>
    <HeadingComponent />
    <input 
      type="text" 
      placeholder="Search for food..." 
      value={searchTerm} 
      onChange={(e) => setSearchTerm(e.target.value)} 
    />
    <FoodList searchTerm={searchTerm}/>
    <FooterComponents/>
    </div>
  )
}

export default App
