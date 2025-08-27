const user = {
  name:"Maxxis",
  imageUrl: "https://preview.redd.it/4xc4w8nnpp481.jpg?width=1080&crop=smart&auto=webp&s=4e03330a77d7e49e66fc87b76b1e1314424e88da",
  imageWidth: 160,
}
const lista =[
  {title: "lista legal", isLegal: true, id: 1},
  {title: "Lista ilegal", isLegal: false, id: 2},
  {title: "Lista mais ou menos legal", isLegal: true, id: 3}
]

export default function MyApp() {
  return (
    <div>
      <h1>Eae {user.name}</h1>
      <img
        src={user.imageUrl}
        style={{
          width: user.imageWidth,
        }}
      />
      <li
        key={lista.id}
        style={{
          color: lista.isLegal ? 'blue' : 'gray',
        }}
      />
    </div>
  );
}