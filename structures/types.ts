type Artiste = {
  name: string;
  picture_medium: string;
};

export interface musique {
  titre: string;
  duration: number;
  song_preview: string;
  artist: Artiste;
}
