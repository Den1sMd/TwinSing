import { useState, useEffect } from "react";
import type { musique } from "../structures/types";

function App() {
  const [songs, setSongs] = useState<musique[]>([]);
  const [index, setIndex] = useState<number>(3);
  const [pause, setPause] = useState(false);

  const [changeleftvalue, setChangeleftvalue] = useState(1);
  const [changerightvalue, setChangerightvalue] = useState(1);

  const actualvalue = songs[index];

  useEffect(() => {
    try {
      async function getsongs() {
        const api = await fetch("http://localhost:5174/api/list");
        const resultat = await api.json();
        setSongs(resultat);
      }
      getsongs();
    } catch (error) {
      console.log(error);
    }
  }, []);

  useEffect(() => {
    if (index == songs.length - 1) {
      setChangerightvalue(0);
      setChangeleftvalue(1);
    }
  }, [index]);

  useEffect(() => {
    if (index == 0) {
      setChangeleftvalue(0);
      setChangerightvalue(1);
    }
  }, [index]);

  console.log(songs[index]);

  return (
    <>
      <div className="container-music">
        {actualvalue ? (
          <p className="text-in-header">
            Montrez nous votre talent sur{" "}
            <span className="song-title">{actualvalue.titre}</span> de{" "}
            <span className="song-title">{actualvalue.artist.name}</span> !
          </p>
        ) : (
          "Pas de titre"
        )}
        {actualvalue ? (
          <div className="container-cadre">
            <div className="container-image">
              <img
                className="for-image-in-cadre"
                src={actualvalue.artist.picture_medium}
                alt={actualvalue.artist.picture_medium}
              />
            </div>

            <div className="container-next-back">
              <div className="container-button">
                <img
                  src="/arrow-left-circle.svg"
                  alt="left-circle"
                  className="buttons-style"
                  onClick={() => setIndex((prev) => prev - changeleftvalue)}
                />
                <img
                  src={pause ? "/pause-circle.svg" : "play-circle.svg"}
                  alt="main-circle"
                  className="buttons-style"
                  onClick={() => setPause((prev) => !prev)}
                />
                <img
                  src="/arrow-right-circle.svg"
                  alt="right-circle"
                  className="buttons-style"
                  onClick={() => setIndex((prev) => prev + changerightvalue)}
                />
              </div>
            </div>
          </div>
        ) : (
          "Chargement..."
        )}
      </div>
    </>
  );
}

export default App;
