import "dotenv/config";
import mongoose from "mongoose";
import { Movie, Show } from "./models.js";

// movie list
const movies = [
  {
    title: "Inception",
    genre: "Sci-Fi",
    language: "English",
    duration: 148,
    description: "A thief steals corporate secrets through dream-sharing technology.",
    poster: "https://picsum.photos/seed/inception/300/450"
  },
  {
    title: "Interstellar",
    genre: "Sci-Fi",
    language: "English",
    duration: 169,
    description: "Explorers travel through a wormhole to ensure human survival.",
    poster: "https://picsum.photos/seed/interstellar/300/450"
  },
  {
    title: "The Dark Knight",
    genre: "Action",
    language: "English",
    duration: 152,
    description: "Batman faces the Joker who plunges Gotham into chaos.",
    poster: "https://picsum.photos/seed/darkknight/300/450"
  },
  {
    title: "Spirited Away",
    genre: "Animation",
    language: "Japanese",
    duration: 125,
    description: "A young girl wanders into a world ruled by spirits.",
    poster: "https://picsum.photos/seed/spiritedaway/300/450"
  }
];

// seed database
async function seed() {
  await mongoose.connect(process.env.MONGO_URI);

  // clear existing
  await Movie.deleteMany({});
  await Show.deleteMany({});

  // insert movies and shows
  for (const item of movies) {
    const movie = await Movie.create(item);
    await Show.insertMany([
      { movie: movie._id, theatre: "PVR Cinemas", date: "2026-10-20", time: "10:00", price: 180 },
      { movie: movie._id, theatre: "INOX", date: "2026-10-20", time: "14:30", price: 220 },
      { movie: movie._id, theatre: "Cinepolis", date: "2026-10-21", time: "19:00", price: 260 }
    ]);
  }

  console.log("Database seeded");
  await mongoose.disconnect();
}

seed();

