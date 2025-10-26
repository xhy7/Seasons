<template>
  <div 
    class="min-h-screen bg-cover bg-center bg-container" 
    :style="{ backgroundImage: `url(${bgImage})` }" 
  >
    <!-- 导航栏容器：包裹Back、标题、Next，按顺序排列 -->
    <div class="container mx-auto px-4 py-6 flex items-center gap-4 relative z-10">
      <!-- 1. Back按钮（左侧） -->
      <button 
        class="bg-green-500 text-white px-5 py-2 rounded-md hover:bg-green-600 transition-all duration-300 shadow-lg"
        @click="handleBack"
      >
        Back
      </button>

      <!-- 2. 大标题（中间，靠左） -->
      <h2 class="text-white text-5xl md:text-6xl font-dancing-script font-bold flex-grow">
        Spring Blossoms
      </h2>

      <!-- 3. Next按钮（右侧） -->
      <button 
        class="bg-green-500 text-white px-5 py-2 rounded-md hover:bg-green-600 transition-all duration-300 shadow-lg"
        @click="handleNext"
      >
        Next
      </button>
    </div>
    <div class="container mx-auto px-4 py-25">
      <div class="flex flex-col md:flex-row gap-8 items-start md:items-center">
        <!-- 左侧文字区：添加relative和z-10保持亮度，不受背景暗化影响 -->
        <div class="md:w-[40%] text-white bg-black/30 rounded-lg p-6 mt-10 md:mt-0 relative z-10">
          <h1 class="text-3xl md:text-4xl font-bold mb-4" v-if="currentItem">
            {{ currentItem.title }}
          </h1>
          <p v-if="currentItem" class="text-base md:text-lg leading-relaxed">
            {{ currentItem.description }}
          </p>
          <button class="mt-6 bg-green-400 text-white px-6 py-3 rounded-md hover:bg-green-600 transition-all duration-300">
            learn more
          </button>
        </div>

        <!-- 右侧图片区：调整按钮为绿色 -->
        <div class="md:w-[60%] relative w-full mt-20">
          <!-- 左箭头按钮：改为绿色背景+白色文字 -->
          <button 
            class="absolute top-1/2 left-2 transform -translate-y-1/2 bg-green-500 text-white p-3 rounded-full hover:bg-green-600 transition-all z-10 shadow-lg"
            @click="scrollLeft"
            aria-label="Scroll left"
          >
            <i class="fas fa-chevron-left"></i>
          </button>

          <!-- 右箭头按钮：改为绿色背景+白色文字 -->
          <button 
            class="absolute top-1/2 right-2 transform -translate-y-1/2 bg-green-500 text-white p-3 rounded-full hover:bg-green-600 transition-all z-10 shadow-lg"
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
                :class="index === currentIndex ? 'ring-4 ring-green-500 shadow-2xl scale-[1.03] translate-y-[-2px]' : 'hover:shadow-xl hover:scale-105 hover:translate-y-[-1px] active:translate-y-[-2px] active:shadow-2xl'"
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
    src: '/img/spring_洱海.jpg',
    src2: '/img/spring_洱海2.jpg',
    alt: 'Erhai Lake',
    title: 'ERHAI LAKE. DALI. YUNNAN',
    description: 'Spring in China is a season of rebirth and color. From the misty rivers of the south to the blooming plains of the north, the land awakens in a gradual wave of green and gold. Mountains glow with new leaves, rivers swell with spring rain, and blossoms adorn ancient temples and quiet villages — all telling the story of renewal, harmony, and the gentle rhythm of life.'
  },
  {
    src: '/img/spring_鸡鸣寺.jpg',
    src2: '/img/spring_鸡鸣寺2.jpg',
    alt: 'Jiming Temple',
    title: 'JIMING TEMPLE. NANJING',
    description: 'The Jiming Temple in Nanjing, China, is a beautiful example of the Chinese Spring. The temple is a symbol of the Spring, and the blossoms of the flowers reflect the spirit of the Spring. The temple is also a place of peace and serenity, with a calm and peaceful atmosphere.'
  },
  {
    src: '/img/spring_婺源.jpg',
    src2: '/img/spring_婺源2.png',
    alt: 'Wuyuan',
    title: 'WUYUAN. JIANGXI, CHINA',
    description: 'Wuyuan in Jiangxi, China, is famous for its golden rapeseed flowers in spring. Terraced fields covered with blossoms create a stunning landscape, drawing photographers and travelers. Ancient villages nestled among the flowers preserve traditional architecture.'
  },
  { 
    src: '/img/spring_西湖.jpg',
    src2: '/img/spring_西湖2.jpg',
    alt: 'Xihu',
    title: 'XIHU. HANGZHOU',
    description: 'West Lake (Xihu) in Hangzhou, China, comes alive in spring with blooming peach blossoms and willow trees. The lake\'s scenic spots, such as the Broken Bridge, become even more enchanting with fresh greenery and gentle breezes.'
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
  // 取模运算：确保索引在 0 ~ imageList.length-1 之间循环
  const activeIndex = Math.floor(sliderRef.value.scrollLeft / itemWidth) % imageList.value.length;
  if (activeIndex >= 0 && activeIndex < imageList.value.length) {
    changeCurrentItem(activeIndex);
  }
};

const scrollLeft = () => {
  if (!sliderRef.value) return;
  const itemWidth = sliderRef.value.children[0]?.offsetWidth || 0;
  const maxScrollLeft = (imageList.value.length - 1) * itemWidth;
  // 计算新的滚动位置：当前位置 - 一张图宽度，若小于0则跳转到最后一张的位置
  const newScrollLeft = sliderRef.value.scrollLeft - itemWidth;
  sliderRef.value.scrollTo({ 
    left: newScrollLeft < 0 ? maxScrollLeft : newScrollLeft, 
    behavior: 'smooth' 
  });
};

const scrollRight = () => {
  if (!sliderRef.value) return;
  const itemWidth = sliderRef.value.children[0]?.offsetWidth || 0;
  const maxScrollLeft = (imageList.value.length - 1) * itemWidth;
  // 计算新的滚动位置：当前位置 + 一张图宽度，若超过最大值则跳转到第一张的位置
  const newScrollLeft = sliderRef.value.scrollLeft + itemWidth;
  sliderRef.value.scrollTo({ 
    left: newScrollLeft > maxScrollLeft ? 0 : newScrollLeft, 
    behavior: 'smooth' 
  });
};

// 新增：Back按钮逻辑（返回浏览器上一页）
const handleBack = () => {
  router.go(-1); // 等同于“浏览器后退”，返回上一个访问过的页面
};

// 新增：Next按钮逻辑（跳转到指定路由页面，需替换为你的实际路径）
const handleNext = () => {

   router.push({ path: '/summer' });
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
.ring-green-500 {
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