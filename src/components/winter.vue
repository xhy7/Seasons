<template>
  <div 
    class="min-h-screen bg-cover bg-center bg-container" 
    :style="{ backgroundImage: `url(${bgImage})` }" 
  >
    <!-- 导航栏：冬季专属深蓝色系 -->
    <div class="container mx-auto px-4 py-6 flex items-center gap-4 relative z-10">
      <button 
        class="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition-all duration-300 shadow-lg"
        @click="handleBack"
      >
        Back
      </button>
      <h2 class="text-white text-5xl md:text-6xl font-dancing-script font-bold flex-grow">
        Winter Serenity
      </h2>
      <button 
        class="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition-all duration-300 shadow-lg"
        @click="handleNext"
      >
        Next
      </button>
    </div>

    <!-- 核心内容区：左文右图布局 -->
    <div class="container mx-auto px-4 py-10">
      <div class="flex flex-col md:flex-row gap-8 items-start md:items-center">
        <!-- 左侧文字区 -->
        <div class="md:w-[40%] text-white bg-black/30 rounded-lg p-6 mt-10 md:mt-0 relative z-10">
          <h1 class="text-3xl md:text-4xl font-bold mb-4" v-if="currentItem">
            {{ currentItem.title }}
          </h1>
          <p v-if="currentItem" class="text-base md:text-lg leading-relaxed">
            {{ currentItem.description }}
          </p>
          <button class="mt-6 bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-all duration-300">
            learn more
          </button>
        </div>

        <!-- 右侧图片滑块 -->
        <div class="md:w-[60%] relative w-full mt-20">
          <button 
            class="absolute top-1/2 left-2 transform -translate-y-1/2 bg-blue-500 text-white p-3 rounded-full hover:bg-blue-700 transition-all z-10 shadow-lg"
            @click="scrollLeft"
            aria-label="Scroll left"
          >
            <i class="fas fa-chevron-left"></i>
          </button>
          <button 
            class="absolute top-1/2 right-2 transform -translate-y-1/2 bg-blue-500 text-white p-3 rounded-full hover:bg-blue-700 transition-all z-10 shadow-lg"
            @click="scrollRight"
            aria-label="Scroll right"
          >
            <i class="fas fa-chevron-right"></i>
          </button>

          <div 
            ref="sliderRef"
            class="flex overflow-x-auto scroll-smooth scrollbar-hide pb-4" 
            id="image-slider"
            @scroll="handleScroll"
          >
            <div 
              v-for="(item, index) in imageList" 
              :key="index" 
              class="min-w-full md:min-w-[50%] lg:min-w-[33.333%] scroll-snap-start flex-shrink-0 px-2"
              @click="changeCurrentItem(index)"
            >
              <div 
                class="w-full h-[240px] md:h-[360px] lg:h-[420px] overflow-hidden rounded-xl shadow-lg cursor-pointer transition-all duration-300"
                :class="index === currentIndex ? 'ring-4 ring-blue-500 shadow-2xl scale-[1.03] translate-y-[-2px]' : 'hover:shadow-xl hover:scale-105 hover:translate-y-[-1px] active:translate-y-[-2px] active:shadow-2xl'"
              >
                <img 
                  :src="item.src" 
                  :alt="item.alt" 
                  class="w-full h-full object-cover transition-transform duration-500"  
                >
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

// 冬季景点数据（已根据图片更新：哈尔滨、梅里雪山、苏州、威海）
const imageList = ref([
  {
    src: '/img/winter_哈尔滨.jpg',
    src2: '/img/winter_哈尔滨2.jpg',
    alt: 'Harbin Ice and Snow World',
    title: 'HARBIN ICE WORLD. HEILONGJIANG, CHINA',
    description: 'Harbin Ice and Snow World is China’s most famous winter attraction. Craftsmen carve giant ice sculptures (up to 30 meters tall) from Songhua River ice, and illuminate them with colorful lights at night. The annual Ice Lantern Festival here turns the city into a magical frozen kingdom.'
  },
  {
    src: '/img/winter_梅里雪山.jpg',
    src2: '/img/winter_梅里雪山2.jpg',
    alt: 'Meili Snow Mountain Winter',
    title: 'MEILI SNOW MOUNTAIN. YUNNAN, CHINA',
    description: 'Winter is the best time to see Meili Snow Mountain’s full beauty. The clear winter sky reveals its snow-capped peaks (including the sacred Kawagebo Peak) in perfect detail. Morning sun paints the peaks golden—a sight known as "Golden Crown of Meili" that photographers dream of capturing.'
  },
  {
    src: '/img/winter_苏州.jpg',
    src2: '/img/winter_苏州2.jpg',
    alt: 'Suzhou Gardens in Winter',
    title: 'SUZHOU GARDENS. JIANGSU, CHINA',
    description: 'Suzhou’s classical gardens take on a quiet elegance in winter. Snow covers the zigzag bridges, stone pavilions, and ancient plum blossoms—creating a scene straight out of a traditional Chinese ink painting. It’s a peaceful way to experience the gardens away from the summer crowds.'
  },
  { 
    src: '/img/winter_威海.jpg',
    src2: '/img/winter_威海2.jpg',
    alt: 'Weihai Winter Sea View',
    title: 'WEIHAI COAST. SHANDONG, CHINA',
    description: 'Weihai’s coastline offers a unique winter charm. The cold sea breeze freezes waves into "sea ice flowers" on the shore, while seagulls hover over the icy waters. The coastal roads, lined with snow-dusted pine trees, provide a serene backdrop for winter walks.'
  }
]);

const router = useRouter();
const currentIndex = ref(0);
const currentItem = ref(imageList.value[0]);
const sliderRef = ref(null);
const bgImage = ref(imageList.value[0].src2);

// 切换当前展示内容
const changeCurrentItem = (index) => {
  currentIndex.value = index;
  currentItem.value = imageList.value[index];
  bgImage.value = imageList.value[index].src2; 
};

// 滑块滚动逻辑
const scrollLeft = () => {
  if (sliderRef.value) {
    const itemWidth = sliderRef.value.children[0]?.offsetWidth || 0;
    sliderRef.value.scrollBy({ left: -itemWidth, behavior: 'smooth' });
  }
};
const scrollRight = () => {
  if (sliderRef.value) {
    const itemWidth = sliderRef.value.children[0]?.offsetWidth || 0;
    sliderRef.value.scrollBy({ left: itemWidth, behavior: 'smooth' });
  }
};
const handleScroll = () => {
  if (!sliderRef.value) return;
  const itemWidth = sliderRef.value.children[0]?.offsetWidth || 0;
  const activeIndex = Math.round(sliderRef.value.scrollLeft / itemWidth);
  if (activeIndex >= 0 && activeIndex < imageList.value.length) {
    changeCurrentItem(activeIndex);
  }
};

// 导航按钮逻辑
const handleBack = () => {
  router.go(-1);
};
const handleNext = () => {
  router.push({ path: '/spring' }); // 冬季的下一站是春季，形成四季循环
};

onMounted(() => {
  if (sliderRef.value) {
    sliderRef.value.scrollSnapType = 'x mandatory';
  }
});
</script>

<style scoped>
/* 滚动条隐藏 */
#image-slider::-webkit-scrollbar {
  display: none;
}
#image-slider {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* 背景过渡与暗化 */
.bg-container {
  transition: background-image 0.5s ease-in-out;
  position: relative;
  z-index: 1;
}
.bg-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.6);
  z-index: 0;
}

/* 冬季主题色 */
.ring-blue-500 {
  --tw-ring-color: #1e40af;
}

/* 字体引入 */
@import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&family=Playfair+Display:wght@700;800&family=Inter:wght@400;500&display=swap');
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css');

.font-dancing-script {
  font-family: 'Dancing Script', cursive;
}
.font-playfair {
  font-family: 'Playfair Display', serif;
}
.font-inter {
  font-family: 'Inter', sans-serif;
}
</style>