import { Kiiratas } from "./components/Recept";

function App() {
  return (
    <>
      <Fejlec />
      <Kiiratas />
      <Lablec />
    </>
  );
}

export default App;

const Fejlec = () => {
  return (
    <>
      <h1>Fűszeres Chai recept!</h1>
    </>
  );
};

const Lablec = () => {
  return (
    <>
      <footer>
        <p>Az oldalt készítette: Gipsz Jakab</p>
        <p>A készítés dátuma: 2024.09.30.</p>
        <p>A feladatra fordított idő: XY perc.</p>
        <p>
          Nyilatkozat MI használatáról. Nem használtam MI-t a
          feladatmegoldáshoz. vagy: A feladatmegoldásban használtam MI-t, a
          felelősséget vállalom az elkészült tartalmakért. Az alábbi részeket
          készítettem MI-vel:
        </p>
      </footer>
    </>
  );
};
