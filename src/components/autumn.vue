<template>
  <div 
    class="min-h-screen bg-cover bg-center bg-container" 
    :style="{ backgroundImage: `url(${bgImage})` }" 
  >
    <!-- 导航栏 -->
    <div class="container mx-auto px-4 py-6 flex items-center gap-4 relative z-10">
      <button 
        class="bg-orange-500 text-white px-5 py-2 rounded-md hover:bg-orange-600 transition-all duration-300 shadow-lg"
        @click="handleBack"
      >
        Back
      </button>
      <h2 class="text-white text-5xl md:text-6xl font-dancing-script font-bold flex-grow">
        Autumn Glow
      </h2>
      <button 
        class="bg-orange-500 text-white px-5 py-2 rounded-md hover:bg-orange-600 transition-all duration-300 shadow-lg"
        @click="handleNext"
      >
        Next
      </button>
    </div>

    <!-- 核心内容区 -->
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
          <button class="mt-6 bg-orange-400 text-white px-6 py-3 rounded-md hover:bg-orange-600 transition-all duration-300">
            learn more
          </button>
        </div>

        <!-- 右侧图片滑块 -->
        <div class="md:w-[60%] relative w-full mt-20">
          <button 
            class="absolute top-1/2 left-2 transform -translate-y-1/2 bg-orange-400 text-white p-3 rounded-full hover:bg-orange-600 transition-all z-10 shadow-lg"
            @click="scrollLeft"
            aria-label="Scroll left"
          >
            <i class="fas fa-chevron-left"></i>
          </button>
          <button 
            class="absolute top-1/2 right-2 transform -translate-y-1/2 bg-orange-400 text-white p-3 rounded-full hover:bg-orange-600 transition-all z-10 shadow-lg"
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
                :class="index === currentIndex ? 'ring-4 ring-orange-500 shadow-2xl scale-[1.03] translate-y-[-2px]' : 'hover:shadow-xl hover:scale-105 hover:translate-y-[-1px] active:translate-y-[-2px] active:shadow-2xl'"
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
import { ref, onMounted, nextTick, onUnmounted, watch } from 'vue';
import { useRouter } from 'vue-router';

// 秋季景点数据
const imageList = ref([
  {
    src: '/img/autumn_北京.jpg',
    src2: '/img/autumn_北京2.jpg',
    alt: 'Beijing Autumn Scenery',
    title: 'BEIJING. CHINA',
    description: 'Autumn in Beijing is a feast for the eyes. Parks like Xiangshan and Yuyuantan are dotted with crimson leaves, while the city’s ancient hutongs are wrapped in warm golden light. Late October to early November is the perfect time to experience Beijing’s cozy autumn vibe.'
  },
  {
    src: '/img/autumn_呼伦贝尔.jpg',
    src2: '/img/autumn_呼伦贝尔2.jpg',
    alt: 'Hulunbuir Grassland Autumn',
    title: 'HULUNBUIR GRASSLAND. INNER MONGOLIA, CHINA',
    description: 'Autumn paints Hulunbuir Grassland in golden tones. The endless grasslands fade from green to warm gold, while the birch forests along the rivers turn bright yellow. Herds of cattle and sheep wander through the golden fields, creating a peaceful pastoral scene unique to northern China.'
  },
  {
    src: '/img/autumn_徽州.jpg',
    src2: '/img/autumn_徽州2.jpg',
    alt: 'Huizhou Ancient Villages Autumn',
    title: 'HUIZHOU ANCIENT VILLAGES. ANHUI, CHINA',
    description: 'Huizhou’s ancient villages (like Hongcun and Xidi) shine in autumn. The white walls and black tiles of traditional Hui-style architecture contrast beautifully with the golden ginkgo trees and red maple leaves. Morning mist adds a poetic touch to this UNESCO World Heritage site.'
  },
  { 
    src: '/img/autumn_九寨沟.jpg',
    src2: '/img/autumn_九寨沟2.jpg',
    alt: 'Jiuzhaigou Valley Autumn',
    title: 'JIUZHAIGOU VALLEY. SICHUAN, CHINA',
    description: 'Jiuzhaigou Valley is a autumn wonderland. Its crystal-clear lakes (in blue and green hues) reflect the surrounding forests of red, yellow, and orange leaves. The combination of colorful trees, turquoise waters, and snow-capped mountain peaks makes it one of China’s most breathtaking autumn destinations.'
  }
]);

const router = useRouter();
const currentIndex = ref(0);
const currentItem = ref(imageList.value[0]);
const sliderRef = ref(null);
const bgImage = ref(imageList.value[0].src2);
const itemWidth = ref(0); // 单张图片实际宽度（含边距）
const maxScrollIndex = ref(imageList.value.length - 1); // 最大索引

// 切换当前展示内容
const changeCurrentItem = (index) => {
  currentIndex.value = index;
  currentItem.value = imageList.value[index];
  bgImage.value = imageList.value[index].src2;
  // 手动同步滚动位置（解决最后一张定位问题）
  if (sliderRef.value && itemWidth.value) {
    sliderRef.value.scrollTo({
      left: index * itemWidth.value,
      behavior: 'smooth'
    });
  }
};

// 计算单张图片宽度（含边距）
const calculateItemWidth = () => {
  if (sliderRef.value && sliderRef.value.children.length) {
    itemWidth.value = sliderRef.value.children[0].offsetWidth;
    console.log('单张图片宽度（含边距）：', itemWidth.value); // 调试用
  }
};

// 左滚动
const scrollLeft = () => {
  if (currentIndex.value > 0) {
    changeCurrentItem(currentIndex.value - 1);
  }
};

// 右滚动（直接通过索引控制，彻底解决最后一张问题）
const scrollRight = () => {
  if (currentIndex.value < maxScrollIndex.value) {
    changeCurrentItem(currentIndex.value + 1);
  }
};

// 滚动时同步索引（仅作为辅助，主要通过点击和按钮控制）
const handleScroll = () => {
  if (!sliderRef.value || !itemWidth.value) return;
  const scrollLeft = sliderRef.value.scrollLeft;
  const activeIndex = Math.round(scrollLeft / itemWidth.value);
  if (activeIndex >= 0 && activeIndex <= maxScrollIndex.value) {
    currentIndex.value = activeIndex;
    currentItem.value = imageList.value[activeIndex];
    bgImage.value = imageList.value[activeIndex].src2;
  }
};

// 导航按钮
const handleBack = () => {
  router.go(-1);
};
const handleNext = () => {
  router.push({ path: '/winter' });
};

// 初始化
onMounted(() => {
  // 确保DOM加载完成后计算宽度
  nextTick(() => {
    calculateItemWidth();
    // 监听窗口变化，重新计算宽度
    window.addEventListener('resize', calculateItemWidth);
  });
});

// 监听图片数量变化（动态更新最大索引）
watch(() => imageList.value.length, (newLength) => {
  maxScrollIndex.value = newLength - 1;
});

// 清理
onUnmounted(() => {
  window.removeEventListener('resize', calculateItemWidth);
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
  width: 100%;
  scroll-snap-type: x mandatory; /* 强制吸附到整页 */
}

/* 图片容器样式强化（确保宽度计算准确） */
#image-slider > div {
  box-sizing: border-box; /* 确保padding包含在宽度内 */
}

/* 背景过渡 */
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

/* 秋季主题色 */
.ring-orange-500 {
  --tw-ring-color: #f97316;
}

/* 字体引入 */
@import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&family=Playfair+Display:wght@700;800&family=Inter:wght@400;500&display=swap');
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css');

.font-dancing-script {
  font-family: 'Dancing Script', cursive;
}
</style>