<script setup lang="ts">
import { ref, onMounted } from "vue"
import { useRoute, useRouter } from "vue-router"

interface MovieDetail {
  Title: string
  Year: string
  Rated: string
  Runtime: string
  Genre: string
  Director: string
  Actors: string
  Plot: string
  Poster: string
  imdbRating: string
}

const route = useRoute()
const router = useRouter()

const movie = ref<MovieDetail | null>(null)
const loading = ref(false)
const error = ref("")

const API_KEY = "faf18d3a"

const fetchMovie = async () => {
  loading.value = true

  try {
    const id = route.params.id

    const response = await fetch(
      `https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`
    )

    const data = await response.json()

    if (data.Response === "False") {
      throw new Error(data.Error)
    }

    movie.value = data
  } catch (err: any) {
    error.value =
      err.message.charAt(0).toUpperCase() + err.message.slice(1)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchMovie()
})
</script>

<template>
  <div class="detail-page">

    <!-- Background Glow -->
    <div class="bg-glow glow1"></div>
    <div class="bg-glow glow2"></div>

    <!-- Back Button -->
    <button @click="router.back()" class="back-btn">
      ← Back to Movies
    </button>

    <!-- Loader -->
    <transition name="fade">
      <div v-if="loading" class="loader-wrapper">
        <div class="loader"></div>
        <p>Loading movie details...</p>
      </div>
    </transition>

    <!-- Error -->
    <transition name="fade">
      <p v-if="error" class="error">
        {{ error }}
      </p>
    </transition>

    <!-- Movie Card -->
    <transition name="slide-up" appear>
      <div v-if="movie" class="detail-card">

        <!-- Poster -->
        <div class="poster-wrapper">
          <img
            v-if="movie.Poster !== 'N/A'"
            :src="movie.Poster"
            :alt="movie.Title"
            class="detail-poster"
          />

          <div v-else class="no-image">
            No Image
          </div>

          <!-- Floating Rating -->
          <div class="floating-rating">
            ⭐ {{ movie.imdbRating }}
          </div>
        </div>

        <!-- Info -->
        <div class="detail-info">

          <div class="top-info">
            <span class="tag">{{ movie.Year }}</span>
            <span class="tag">{{ movie.Rated }}</span>
            <span class="tag">{{ movie.Runtime }}</span>
          </div>

          <h1>{{ movie.Title }}</h1>

          <p class="genre">
            {{ movie.Genre }}
          </p>

          <div class="info-grid">
            <div class="info-card">
              <h3>Director</h3>
              <p>{{ movie.Director }}</p>
            </div>

            <div class="info-card">
              <h3>Actors</h3>
              <p>{{ movie.Actors }}</p>
            </div>
          </div>

          <div class="plot-card">
            <h2>Storyline</h2>
            <p>
              {{ movie.Plot }}
            </p>
          </div>

        </div>

      </div>
    </transition>

  </div>
</template>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap");

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.detail-page {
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
  background: rgba(0, 255, 200, 0.12);
  top: -120px;
  left: -120px;
}

.glow2 {
  background: rgba(140, 0, 255, 0.12);
  bottom: -120px;
  right: -120px;
}

/* Back Button */
.back-btn {
  position: relative;
  z-index: 2;
  border: none;
  background: rgba(255,255,255,0.08);
  color: white;
  padding: 14px 24px;
  border-radius: 16px;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 500;
  margin-bottom: 40px;
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,0.08);
  transition: 0.3s ease;
}

.back-btn:hover {
  transform: translateY(-3px);
  background: rgba(255,255,255,0.12);
}

/* Loader */
.loader-wrapper {
  text-align: center;
  margin-top: 100px;
  position: relative;
  z-index: 2;
}

.loader {
  width: 65px;
  height: 65px;
  border: 5px solid rgba(255,255,255,0.1);
  border-top-color: #00ffd5;
  border-radius: 50%;
  margin: auto;
  animation: spin 1s linear infinite;
}

/* Error */
.error {
  text-align: center;
  margin-top: 40px;
  color: #ff5f7a;
  font-weight: 500;
  position: relative;
  z-index: 2;
}

/* Main Card */
.detail-card {
  position: relative;
  z-index: 2;
  max-width: 1200px;
  margin: auto;
  display: flex;
  gap: 50px;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.08);
  backdrop-filter: blur(18px);
  border-radius: 30px;
  padding: 30px;
  box-shadow: 0 20px 50px rgba(0,0,0,0.4);
  animation: fadeUp 1s ease;
}

/* Poster */
.poster-wrapper {
  position: relative;
  flex-shrink: 0;
}

.detail-poster {
  width: 320px;
  border-radius: 24px;
  object-fit: cover;
  transition: 0.5s ease;
  box-shadow: 0 20px 40px rgba(0,0,0,0.45);
}

.detail-poster:hover {
  transform: scale(1.03);
}

.no-image {
  width: 320px;
  height: 480px;
  border-radius: 24px;
  background: #111827;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #888;
}

/* Floating Rating */
.floating-rating {
  position: absolute;
  bottom: 20px;
  right: 20px;
  background: rgba(0,0,0,0.7);
  backdrop-filter: blur(10px);
  padding: 12px 18px;
  border-radius: 14px;
  font-weight: 600;
  color: #ffd54f;
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}

/* Info */
.detail-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.top-info {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
}

.tag {
  background: rgba(255,255,255,0.08);
  padding: 10px 18px;
  border-radius: 999px;
  font-size: 0.85rem;
  color: #d9d9d9;
  border: 1px solid rgba(255,255,255,0.08);
}

.detail-info h1 {
  font-size: 3rem;
  margin-bottom: 15px;
  line-height: 1.1;
}

.genre {
  font-size: 1rem;
  color: #00ffd5;
  margin-bottom: 30px;
  font-weight: 500;
}

/* Info Grid */
.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.info-card {
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.06);
  padding: 22px;
  border-radius: 20px;
  transition: 0.3s ease;
}

.info-card:hover {
  transform: translateY(-5px);
  background: rgba(255,255,255,0.06);
}

.info-card h3 {
  font-size: 1rem;
  margin-bottom: 10px;
  color: white;
}

.info-card p {
  color: #b8b8b8;
  line-height: 1.7;
}

/* Plot */
.plot-card {
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.06);
  padding: 28px;
  border-radius: 24px;
}

.plot-card h2 {
  margin-bottom: 14px;
  font-size: 1.4rem;
}

.plot-card p {
  color: #b5b5b5;
  line-height: 1.9;
}

/* Animations */
@keyframes spin {
  to {
    transform: rotate(360deg);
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

/* Vue Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-up-enter-active {
  transition: all 0.8s ease;
}

.slide-up-enter-from {
  opacity: 0;
  transform: translateY(40px);
}

/* Responsive */
@media (max-width: 950px) {
  .detail-card {
    flex-direction: column;
    align-items: center;
  }

  .detail-info h1 {
    font-size: 2.3rem;
  }

  .detail-poster,
  .no-image {
    width: 100%;
    max-width: 400px;
  }
}

@media (max-width: 600px) {
  .detail-page {
    padding: 20px;
  }

  .detail-card {
    padding: 20px;
    border-radius: 24px;
  }

  .detail-info h1 {
    font-size: 2rem;
  }

  .plot-card {
    padding: 20px;
  }
}
</style>