import express, { json } from "express";
import cors from "cors";
import { config } from "node:process";
import { error } from "node:console";
import type { musique } from "../structures/types";

const app = express();
const port = 5174;

console.log("DATABASE ON");

app.use(cors());
app.use(express.json());

app.listen(port, () => {
  console.log(`Server on sur le port ${port}`);
});

app.get("/api/list", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.deezer.com/chart/0/tracks?limit=10",
    );
    const data = await response.json();

    const musisques: musique[] = data.data.map((t: any) => ({
      titre: t.title,
      duration: t.duration,
      song_preview: t.preview,
      artist: {
        name: t.artist.name,
        picture_medium: t.artist.picture_medium,
      },
    }));
    res.json(musisques);
  } catch (err) {
    console.error(err);
    res.status(500);
  }
});
