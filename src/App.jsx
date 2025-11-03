import './App.css'
import data from './data.json'
import Item from './Item.jsx'

const items = data.map(item => 
    Item(item.icon, item.category, item.score)

)

function App() {

  return (
    <>
    <div class="md:w-xl flex flex-col md:flex-row md:rounded-3xl shadow-md bg-white w-full h-dvh md:h-auto">
      <div class="bg-gradient-to-b from-blue-600 to-blue-500 rounded-b-4xl md:rounded-3xl p-10  flex flex-col items-center text-center text-white gap-4 w-full">
        <div>Your Result</div>
        <div class="bg-blue-500 w-50 h-50 rounded-full flex flex-col items-center justify-center">
          <div class="text-6xl font-semibold">76</div>
          <div class="text-sm">of 100</div>
        </div>
        <div class="text-3xl font-semibold">Great</div>
        <div>You scored higher than 65% of the people who have taken these tests</div>
      </div>
      <div class="flex flex-col w-100 bg-white p-10 gap-4 rounded-3xl w-full">
        <div className="summary font-semibold">Summary</div>
        {items}
        <button class="font-semibold text-white bg-blue-900 p-2 rounded-3xl">Continue</button>
        
        </div>
      </div>
    </>
  )
}

export default App
