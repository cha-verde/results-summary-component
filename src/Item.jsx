import "./Item.css";


function Item(icon, category, score) {
    console.log(category);
  return (
    <>
      <div key={Math.random()} className={`${category} flex flex-row p-3 rounded-lg text-xs`}>
        <img src={icon} alt=""></img>
        <div class="font-semibold ml-2">{category}</div>
        <div class="ml-auto flex">
          <div class="ml-2 text-black">{score}</div>
          <div class="text-gray-500">/100</div>
        </div>
      </div>
    </>
  );
}

export default Item;
