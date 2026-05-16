<script lang="ts" setup>
import { ref } from "vue"
import { RouterLink } from "vue-router"

interface Movie {
  Title: string
  Year: string
  imdbID: string
  Poster: string
}

const search = ref("")
const movies = ref<Movie[]>([])
const loading = ref(false)
const error = ref("")

const API_KEY = "faf18d3a"

const handleSearch = async () => {
  error.value = ""

  if (!search.value.trim()) {
    error.value = "Please enter a movie name"
    return
  }

  loading.value = true

  try {
    const response = await fetch(
      `https://www.omdbapi.com/?s=${search.value}&apikey=${API_KEY}`
    )

    const data = await response.json()

    if (data.Response === "False") {
      throw new Error(data.Error)
    }

    movies.value = data.Search
  } catch (err: any) {
    error.value =
      err.message.charAt(0).toUpperCase() + err.message.slice(1)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="app">

    <!-- Background Glow -->
    <div class="bg-glow glow1"></div>
    <div class="bg-glow glow2"></div>

    <!-- Hero -->
    <section class="hero">
      <h1 class="title">
        🎬 Movie<span>Verse</span>
      </h1>

      <p class="subtitle">
        Discover trending movies, classics, and your favourite films instantly.
      </p>

      <!-- Search -->
      <form class="search-box" @submit.prevent="handleSearch">
        <input
          v-model="search"
          type="text"
          placeholder="Search for movies..."
        />

        <button type="submit">
          Search
        </button>
      </form>

      <!-- Error -->
      <transition name="fade">
        <p v-if="error" class="error">
          {{ error }}
        </p>
      </transition>

      <!-- Loader -->
      <transition name="fade">
        <div v-if="loading" class="loader-wrapper">
          <div class="loader"></div>
          <p>Searching amazing movies...</p>
        </div>
      </transition>
    </section>

    <!-- Empty State -->
    <transition name="fade">
      <div
        v-if="!loading && movies.length === 0 && !error"
        class="empty-state"
      >
        <h2>🍿 Start Exploring</h2>
        <p>Search for your favourite movies above.</p>
      </div>
    </transition>

    <!-- Movies -->
    <transition-group
      name="card"
      tag="div"
      class="movies-grid"
    >

      <RouterLink
        v-for="movie in movies"
        :key="movie.imdbID"
        :to="`/movie/${movie.imdbID}`"
        class="movie-card-link"
      >

        <div class="movie-card">

          <!-- Poster -->
          <div class="poster-wrapper">

            <img
              v-if="movie.Poster !== 'N/A'"
              :src="movie.Poster"
              :alt="movie.Title"
              class="poster"
            />

            <div v-else class="no-image">
              No Image
            </div>

            <!-- Overlay -->
            <div class="overlay">
              <button>
                View Details
              </button>
            </div>

          </div>

          <!-- Info -->
          <div class="movie-info">
            <h2>{{ movie.Title }}</h2>
            <p>{{ movie.Year }}</p>
          </div>

        </div>

      </RouterLink>

    </transition-group>

  </div>
</template>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap");

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.app {
  min-height: 100vh;
  background: #050816;
  color: white;
  padding: 40px 20px;
  font-family: "Poppins", sans-serif;
  position: relative;
  overflow: hidden;
}

/* Background Glow */
.bg-glow {
  position: absolute;
  width: 400px;
  height: 400px;
  border-radius: 50%;
  filter: blur(120px);
  z-index: 0;
  animation: float 8s ease-in-out infinite;
}

.glow1 {
  background: rgba(0, 255, 200, 0.15);
  top: -100px;
  left: -100px;
}

.glow2 {
  background: rgba(140, 0, 255, 0.15);
  bottom: -100px;
  right: -100px;
}

/* Hero */
.hero {
  position: relative;
  z-index: 1;
  text-align: center;
  margin-bottom: 50px;
  animation: fadeUp 1s ease;
}

.title {
  font-size: 4rem;
  font-weight: 700;
  margin-bottom: 10px;
}

.title span {
  color: #00ffd5;
}

.subtitle {
  color: #b3b3b3;
  margin-bottom: 35px;
  font-size: 1rem;
}

/* Search */
.search-box {
  width: 100%;
  max-width: 700px;
  margin: auto;
  display: flex;
  gap: 15px;
  background: rgba(255, 255, 255, 0.08);
  padding: 12px;
  border-radius: 20px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,0.08);
  box-shadow: 0 10px 40px rgba(0,0,0,0.3);
}

.search-box input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: white;
  padding: 15px;
  font-size: 1rem;
}

.search-box input::placeholder {
  color: #999;
}

.search-box button {
  border: none;
  background: linear-gradient(135deg, #00ffd5, #6a5cff);
  color: white;
  padding: 15px 28px;
  border-radius: 14px;
  cursor: pointer;
  font-weight: 600;
  transition: 0.3s;
  box-shadow: 0 10px 20px rgba(0,255,213,0.2);
}

.search-box button:hover {
  transform: translateY(-3px) scale(1.03);
  box-shadow: 0 15px 30px rgba(0,255,213,0.4);
}

/* Error */
.error {
  margin-top: 20px;
  color: #ff5c7c;
  font-weight: 500;
}

/* Loader */
.loader-wrapper {
  margin-top: 30px;
  position: relative;
  z-index: 1;
}

.loader {
  width: 60px;
  height: 60px;
  border: 5px solid rgba(255,255,255,0.1);
  border-top-color: #00ffd5;
  border-radius: 50%;
  margin: auto;
  animation: spin 1s linear infinite;
}

/* Empty State */
.empty-state {
  text-align: center;
  margin-top: 60px;
  color: #aaa;
  animation: fadeUp 0.8s ease;
  position: relative;
  z-index: 1;
}

/* Grid */
.movies-grid {
  position: relative;
  z-index: 1;
  margin-top: 50px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 30px;
}

/* Router Link */
.movie-card-link {
  text-decoration: none;
  color: inherit;
}

/* Card */
.movie-card {
  background: rgba(255,255,255,0.05);
  border-radius: 24px;
  overflow: hidden;
  backdrop-filter: blur(14px);
  border: 1px solid rgba(255,255,255,0.08);
  transition: 0.4s ease;
  transform-style: preserve-3d;
  animation: fadeUp 0.7s ease;
}

.movie-card:hover {
  transform: translateY(-10px) rotateX(4deg);
  box-shadow: 0 20px 50px rgba(0,0,0,0.4);
}

/* Poster */
.poster-wrapper {
  position: relative;
  overflow: hidden;
}

.poster {
  width: 100%;
  height: 350px;
  object-fit: cover;
  transition: 0.5s;
}

.movie-card:hover .poster {
  transform: scale(1.08);
}

.no-image {
  height: 350px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #111827;
  color: #777;
}

/* Overlay */
.overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(0,0,0,0.9),
    rgba(0,0,0,0.2)
  );
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 20px;
  opacity: 0;
  transition: 0.4s;
}

.movie-card:hover .overlay {
  opacity: 1;
}

.overlay button {
  background: white;
  color: black;
  border: none;
  padding: 12px 22px;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
}

.overlay button:hover {
  transform: scale(1.05);
}

/* Info */
.movie-info {
  padding: 20px;
}

.movie-info h2 {
  font-size: 1.1rem;
  margin-bottom: 8px;
}

.movie-info p {
  color: #b8b8b8;
}

/* Animations */
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }

  50% {
    transform: translateY(30px);
  }
}

/* Vue Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.card-enter-active {
  transition: all 0.5s ease;
}

.card-enter-from {
  opacity: 0;
  transform: translateY(40px);
}

.card-leave-to {
  opacity: 0;
  transform: scale(0.9);
}

/* Responsive */
@media (max-width: 768px) {
  .title {
    font-size: 2.8rem;
  }

  .search-box {
    flex-direction: column;
  }

  .search-box button {
    width: 100%;
  }
}
</style>