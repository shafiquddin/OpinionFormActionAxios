import { Header } from "./components/Header";
import { Opinions } from "./components/Opinions";
import { NewOpinion } from "./components/NewOpinion";
import { OpinionContextProvider } from "./store/opinions-context";

function App() {
  return (
    <>
      <Header />
      <main>
        <OpinionContextProvider>
          <NewOpinion />
          <Opinions />
        </OpinionContextProvider>
      </main>
    </>
  );
}

export default App;
