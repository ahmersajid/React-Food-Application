export default function FoodList({ searchTerm }) {
const dummyData = [
{
  title: "Biryani",
  img: "https://i.ytimg.com/vi/XOFqB3cB7To/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLASvHRRBUSEjlyWoBidH553BUM6Aw",
  paragraph: "Delicious biryani, a flavorful rice dish",
  quantity: 7
},

{
  title: "Karahi",
  img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL9MWulr3--OgmkHs6Y6LBM4N4ybPlNd-Z-g&s",
  paragraph: "Delicious Karahi, a popular Pakistani dish",
  quantity: 5
},

{
  title: "Nihari",
  img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgShCi4dC4k8GmZe12KahDVdlJ6vvyGT_rrQ&s",
  paragraph: "Delicious nihari, a traditional Pakistani dish",
  quantity: 4
},

{
  title: "Haleem",
  img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrUBAeXwt-LyA6S-bY8IoYC2-7Z9gbrbuQGA&s",
  paragraph: "Delicious haleem, a slow-cooked stew",
  quantity: 6
},

{
  title: "Pulao",
  img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQkZe65jwTtPzg732Y_oSU1sL7asTc_3h9rg&s",
  paragraph: "Delicious pulao, a fragrant rice dish",
  quantity: 8
},

{
  title: "Seekh Kabab",
  img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR93N09U6Gm5SDMgUhc4rhO0LhR0C-HAS-qog&s",
  paragraph: "Delicious seekh kabab, a popular Pakistani dish",
  quantity: 10
},

{
  title: "Chapli Kabab",
  img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk3AVD3Ga-m-Qw4h4xs-GOElIkRzbEvAdESw&s",
  paragraph: "Delicious chapli kabab, a popular Pakistani dish",
  quantity: 9
},

{
  title: "Paratha",
  img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPAW8KOeSpXRKpeTWFHf6oL4E5pbV2hjkkJQ&s",
  paragraph: "Delicious paratha, a traditional Pakistani flatbread",
  quantity: 0
},

{
  title: "Samosa",
  img: "https://www.cubesnjuliennes.com/wp-content/uploads/2020/08/Best-Mutton-Keema-Samosa-Recipe-1-500x500.jpg",
  paragraph: "Delicious samosa, a popular Pakistani snack",
  quantity: 15
},

{
  title: "Gulab Jamun",
  img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToiLbR1sOiQvyOkZQX-l11i3V9tHxquE2O6g&s",
  paragraph: "Delicious gulab jamun, a popular Pakistani dessert",
  quantity: 20
},
];

  const filteredData = dummyData.filter(item => 
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.paragraph.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return(
   <ul id='foodlist'>
 {
  filteredData.map(function (foodItem) {
    return (
      <li>
        <div id='imgArea'>
          <img src={foodItem.img} alt={foodItem.title} />
        </div>
        <div>
          <h4 id="FoodTitleName">{foodItem.title}</h4>
          <p>{foodItem.paragraph}</p>
          <p>{foodItem.quantity == 0 ? 'Sold Out' : 
          `Available: ${foodItem.quantity}`} {foodItem.quantity >= 20 ? "Buy 1 get 1 Free" : ""}</p>
        </div>
      </li>
    );
  })
 }
        
</ul>
  )
}