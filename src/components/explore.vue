<template>
  <section class="min-h-screen bg-amber-50 py-8 px-4">
    <!-- 顶部大标题（全屏宽度） -->
    <div class="max-w-5xl mx-auto mb-8">
      <h1 class="text-5xl md:text-7xl font-bold text-gray-900 text-center">
        SEASONS OF CHINA
      </h1>
    </div>

    <!-- 下方左图右文区域 -->
    <header class="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8 mb-12">
      <!-- 左侧图片 -->
      <div class="w-full md:w-1/2 rounded-xl shadow-md overflow-hidden title-image-aspect">
        <img 
          src='/img/explore_bk.jpg' 
          alt="Seasonal landscape" 
          class="w-full h-full object-cover"
        >
      </div>
      <!-- 右侧文字描述 -->
      <div class="w-full md:w-1/2 text-center md:text-left">
        <h2 class="text-3xl md:text-4xl font-great-vibes text-gray-800 mb-4">
          The Spirit of the Seasons, the Soul of China
        </h2>
        <p class="text-gray-600 leading-relaxed">
          Across mountains and rivers, through blossoms and snow, China’s landscapes shift with the pulse of the seasons. This website captures that living rhythm — an ever-changing canvas where time, color, and culture flow together.
        </p>
      </div>
    </header>

    <!-- 引导文字 -->
    <div class="text-center py-4 text-gray-700 italic font-great-vibes text-2xl">
      <p>Explore China's Four Seasons</p>
    </div>

    <!-- 四季卡片列表（与标题图片同比例） -->
    <main class="max-w-2xl mx-auto flex flex-col gap-8 py-6">
      <!-- 春季卡片 -->
      <router-link to="/spring" class="block group w-full">
        <div class="relative rounded-xl overflow-hidden shadow-md title-image-aspect transform group-hover:scale-[1.01] transition-all duration-300 w-full">
          <img 
            src="/img/spring_card.jpg" 
            alt="Spring Blossoms" 
            class="w-full h-full object-cover"
          >
          <h2 class="absolute bottom-4 left-0 right-0 text-center text-3xl md:text-4xl font-bubblegum text-white 
                     drop-shadow-xl transition-opacity duration-300 group-hover:opacity-100 opacity-90">
            Spring Blossoms
          </h2>
        </div>
      </router-link>

      <!-- 夏季卡片 -->
      <router-link to="/summer" class="block group w-full">
        <div class="relative rounded-xl overflow-hidden shadow-md title-image-aspect transform group-hover:scale-[1.01] transition-all duration-300 w-full">
          <img 
            src="/img/summer_card.jpg" 
            alt="Summer Breeze" 
            class="w-full h-full object-cover"
          >
          <h2 class="absolute bottom-4 left-0 right-0 text-center text-3xl md:text-4xl font-bubblegum text-white 
                     drop-shadow-xl transition-opacity duration-300 group-hover:opacity-100 opacity-90">
            Summer Breeze
          </h2>
        </div>
      </router-link>

      <!-- 秋季卡片 -->
      <router-link to="/autumn" class="block group w-full">
        <div class="relative rounded-xl overflow-hidden shadow-md title-image-aspect transform group-hover:scale-[1.01] transition-all duration-300 w-full">
          <img 
            src="/img/autumn_card.jpg" 
            alt="Autumn Glow" 
            class="w-full h-full object-cover"
          >
          <h2 class="absolute bottom-4 left-0 right-0 text-center text-3xl md:text-4xl font-bubblegum text-white 
                     drop-shadow-xl transition-opacity duration-300 group-hover:opacity-100 opacity-90">
            Autumn Glow
          </h2>
        </div>
      </router-link>

      <!-- 冬季卡片 -->
      <router-link to="/winter" class="block group w-full">
        <div class="relative rounded-xl overflow-hidden shadow-md title-image-aspect transform group-hover:scale-[1.01] transition-all duration-300 w-full">
          <img 
            src="/img/winter_card.jpg" 
            alt="Winter Serenity" 
            class="w-full h-full object-cover"
          >
          <h2 class="absolute bottom-4 left-0 right-0 text-center text-3xl md:text-4xl font-bubblegum text-white 
                     drop-shadow-xl transition-opacity duration-300 group-hover:opacity-100 opacity-90">
            Winter Serenity
          </h2>
        </div>
      </router-link>
    </main>
  </section>
</template>

<style scoped>
/* 引入字体 */
@import url('https://fonts.googleapis.com/css2?family=Bubblegum+Sans&family=Great+Vibes&family=Inter:wght@400;600&display=swap');

/* 字体类定义 */
.font-bubblegum {
  font-family: 'Bubblegum Sans', cursive;
}
.font-great-vibes {
  font-family: 'Great Vibes', cursive;
}
.font-inter {
  font-family: 'Inter', sans-serif;
}

/* 统一图片比例 */
.title-image-aspect {
  aspect-ratio: 16/9; /* 与顶部图片保持一致 */
}

/* 响应式调整 */
@media (max-width: 768px) {
  .text-3xl { font-size: 2rem; }
  .text-4xl { font-size: 2.5rem; }
  .text-5xl { font-size: 3rem; }
  .text-7xl { font-size: 4rem; } /* 大标题响应式缩小 */
  .bottom-4 { bottom: 1rem !important; }
}

@media (max-width: 480px) {
  .text-3xl { font-size: 1.8rem; }
  .text-4xl { font-size: 2.2rem; }
  .text-5xl { font-size: 2.5rem; }
  .text-7xl { font-size: 3rem; }
  main { max-width: 90% !important; }
}
</style>