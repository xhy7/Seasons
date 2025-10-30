<template>
  <div 
    class="min-h-screen bg-cover bg-center bg-container" 
    :style="{ backgroundImage: `url(${bgImage})` }" 
  >
    <!-- 导航栏容器：包裹Back、标题、Next，按顺序排列 -->
    <div class="container mx-auto px-4 py-6 flex items-center gap-4 relative z-10">
      <!-- 1. Back按钮（左侧） -->
      <button 
        class="bg-blue-500 text-white px-5 py-2 rounded-md hover:bg-blue-600 transition-all duration-300 shadow-lg"
        @click="handleBack"
      >
        Back
      </button>

      <!-- 2. 大标题（中间，靠左） -->
      <h2 class="text-white text-5xl md:text-6xl font-dancing-script font-bold flex-grow">
        Summer Breezes
      </h2>

      <!-- 3. Next按钮（右侧） -->
      <button 
        class="bg-blue-500 text-white px-5 py-2 rounded-md hover:bg-blue-600 transition-all duration-300 shadow-lg"
        @click="handleNext"
      >
        Next
      </button>
    </div>
    <div class="container mx-auto px-4 py-10">
      <div class="flex flex-col md:flex-row gap-8 items-start md:items-center">
        <!-- 左侧文字区：添加relative和z-10保持亮度，不受背景暗化影响 -->
        <div class="md:w-[40%] text-white bg-black/30 rounded-lg p-6 mt-10 md:mt-0 relative z-10">
          <h1 class="text-3xl md:text-4xl font-bold mb-4" v-if="currentItem">
            {{ currentItem.title }}
          </h1>
          <p v-if="currentItem" class="text-base md:text-lg leading-relaxed">
            {{ currentItem.description }}
          </p>
          <button class="mt-6 bg-blue-400 text-white px-6 py-3 rounded-md hover:bg-blue-600 transition-all duration-300">
            learn more
          </button>
        </div>

        <!-- 右侧图片区：调整按钮为绿色 -->
        <div class="md:w-[60%] relative w-full mt-20">
          <!-- 左箭头按钮：改为绿色背景+白色文字 -->
          <button 
            class="absolute top-1/2 left-2 transform -translate-y-1/2 bg-blue-400 text-white p-3 rounded-full hover:bg-blue-600 transition-all z-10 shadow-lg"
            @click="scrollLeft"
            aria-label="Scroll left"
          >
            <i class="fas fa-chevron-left"></i>
          </button>

          <!-- 右箭头按钮：改为绿色背景+白色文字 -->
          <button 
            class="absolute top-1/2 right-2 transform -translate-y-1/2 bg-blue-400 text-white p-3 rounded-full hover:bg-blue-600 transition-all z-10 shadow-lg"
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
// 脚本部分不变，省略...
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const imageList = ref([
  {
    src: '/img/summer_三亚.jpg',
    src2: '/img/summer_三亚2.jpg',
    alt: 'Sanya Beach',
    title: 'SANYA BEACH. HAINAN, CHINA',
    description: 'Sanya Beach in Hainan, China, is a tropical paradise during the summer. With its golden sands, swaying palm trees, and crystal-clear waters, it offers a perfect escape for beach lovers. The vibrant marine life and water sports activities make it a popular destination for tourists seeking sun and sea.'
  },
  {
    src: '/img/summer_六盘水.jpg',
    src2: '/img/summer_六盘水2.jpg',
    alt: 'Liupanshui Summer Scenery',
    title: 'LIUPANSHUI SUMMER SCENERY. GUIZHOU, CHINA',
    description: 'Liupanshui, located in Guizhou, China, is renowned for its cool summer climate and lush landscapes. The city is surrounded by karst mountains, verdant forests, and clear rivers, making it an ideal destination to escape the summer heat. Visitors can explore scenic spots like the Liupanshui Grand Canyon and enjoy the refreshing natural beauty.'  
  },
  {
    src: '/img/summer_恩施.jpg',
    src2: '/img/summer_恩施2.jpg',
    alt: 'Enshi Grand Canyon',
    title: 'ENSHI GRAND CANYON. HUBEI, CHINA',
    description: 'Enshi Grand Canyon in Hubei, China, is a breathtaking natural wonder that showcases dramatic cliffs, lush forests, and winding rivers. During summer, the canyon is enveloped in vibrant greenery, making it an ideal spot for hiking and photography. The cool shade of the trees and the sound of flowing water provide a refreshing escape from the summer heat.'
  }, 
    { 
    src: '/img/summer_新疆.jpeg',
    src2: '/img/summer_新疆2.jpg',
    alt: 'Xinjiang Landscapes',
    title: 'XINJIANG LANDSCAPES. CHINA',
    description: 'Xinjiang, China, offers diverse landscapes that come alive in summer. From the vast deserts to the lush oases and towering mountains, Xinjiang is a land of contrasts. The region is rich in cultural heritage, with vibrant markets and traditional music adding to the summer experience. Visitors can explore the unique blend of natural beauty and cultural richness that defines Xinjiang.' 
  },
]);

const router = useRouter();
const currentIndex = ref(0);
const currentItem = ref(imageList.value[0]);
const sliderRef = ref(null);
const bgImage = ref(imageList.value[0].src2);

const changeCurrentItem = (index) => {
  currentIndex.value = index;
  currentItem.value = imageList.value[index];
  bgImage.value = imageList.value[index].src2; 
};

const handleScroll = () => {
  if (!sliderRef.value) return;
  const itemWidth = sliderRef.value.children[0]?.offsetWidth || 0;
  const activeIndex = Math.round(sliderRef.value.scrollLeft / itemWidth);
  if (activeIndex >= 0 && activeIndex < imageList.value.length) {
    changeCurrentItem(activeIndex);
  }
};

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
// 新增：Back按钮逻辑（返回浏览器上一页）
const handleBack = () => {
  router.go(-1); // 等同于“浏览器后退”，返回上一个访问过的页面
};

// 新增：Next按钮逻辑（跳转到指定路由页面，需替换为你的实际路径）
const handleNext = () => {

   router.push({ path: '/autumn' });
};


onMounted(() => {
  if (sliderRef.value) {
    sliderRef.value.scrollSnapType = 'x mandatory';
  }
});
</script>

<style scoped>
/* 样式部分其他内容不变，重点看以下调整 */
#image-slider::-webkit-scrollbar {
  display: none;
}
#image-slider {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
/* 背景图切换时的平滑过渡 */
.bg-container {
  transition: background-image 0.5s ease-in-out;  /* 0.5秒平滑过渡 */
}

/* 背景变暗伪元素（层级0） */
.bg-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.6);
  z-index: 0; /* 背景层级最低 */
}
.bg-container {
  position: relative;
  z-index: 1; /* 容器基础层级 */
}

/* 选中状态边框 */
.ring-blue-500 {
  --tw-ring-color: #4CAF50;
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