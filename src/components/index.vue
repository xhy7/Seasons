<template>
  <section class="relative h-screen overflow-hidden">
    <!-- 背景图容器（可替换为自己的图片路径） -->
    <div class="absolute inset-0 bg-cover bg-center" style="background-image: url('/img/index.jpg');"></div>
    <!-- 背景叠加层（增强文字可读性） -->
    <div class="absolute inset-0 bg-black/50"></div>


    <!-- 导航栏：强化视觉层级与交互 -->
    <nav class="absolute top-0 left-0 right-0 flex justify-between items-center px-6 py-4 z-50 backdrop-blur-md bg-black/20 border-b border-white/10 transition-all duration-300">
      <router-link to="/spring" class="text-white text-3xl font-bold font-playfair">SEASONS</router-link>
      <div class="flex space-x-6">
        <router-link to="/spring" class="text-white hover:text-green-300 transition-colors relative">spring</router-link>
        <router-link to="/summer" class="text-white hover:text-blue-300 transition-colors relative">summer</router-link>
        <a href="#autumn" class="text-white hover:text-orange-300 transition-colors relative">autumn</a>
        <a href="#winter" class="text-white hover:text-blue-600 transition-colors relative">winter</a>
      </div>
    </nav>

    <!-- 核心文案区域：屏幕中心对齐 -->
    <div class="absolute inset-0 z-10 flex flex-col items-center justify-center text-white">
      <h1 class="text-4xl md:text-5xl font-playfair font-bold mb-4">Every Season Tells a Story</h1>
      <p class="text-xl md:text-2xl font-dancing mb-8 text-center">
        Journey through the seasons and witness how time paints China with colors only nature can create.
      </p>
      <!-- 探索按钮：长方形样式 -->
      <router-link to="/explore"
        class="inline-block border-2 border-white text-white text-xl font-bold px-8 py-3 hover:bg-white hover:text-black transition-all duration-300"
      >
        explore
      </router-link>
    </div>
  </section>
</template>


<script setup>
// 无逻辑，仅作为组件载体
</script>


<style scoped>
/* 引入字体（匹配设计风格） */
@import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600&family=Playfair+Display:wght@700&family=Inter:wght@700&display=swap');




/* 导航链接 hover 效果（下划线动画） */
nav .flex a::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 1px;
  transition: width 0.3s ease;
}



/* 为不同季节链接设置专属下划线颜色 */
nav .flex a[href="/spring"]::after { /* 新增这一行，匹配router-link生成的a标签 */
  background-color: #a7f3d0; /* 春绿色 */
}
nav .flex a[href="/summer"]::after {
  background-color: #08c3f2; /* 夏黄色 */
}
nav .flex a[href="#autumn"]::after {
  background-color: #fcd34d; /* 秋橙色 */
}
nav .flex a[href="#winter"]::after {
  background-color: #062af5; /* 冬蓝色 */
}


/*  hover 时显示下划线 */
nav .flex a:hover::after {
  width: 100%;
}


/* 字体类定义 */
.font-playfair {
  font-family: 'Playfair Display', serif;
}
.font-dancing {
  font-family: 'Dancing Script', cursive;
}
.font-inter {
  font-family: 'Inter', sans-serif;
}




/* 响应式调整 */
@media (max-width: 768px) {
  h1.text-4xl {
    font-size: 2.5rem;
  }
  p.text-xl {
    font-size: 1.25rem;
  }
  a.inline-block {
    font-size: 1rem;
    padding: 0.5rem 1rem;
  }
  nav > a {
    font-size: 2rem;
  }
  nav .flex a {
    font-size: 0.9rem;
  }
}


@media (max-width: 480px) {
  h1.text-4xl {
    font-size: 2rem;
  }
  p.text-xl {
    font-size: 1rem;
  }


  a.inline-block {
    font-size: 1rem;
    padding: 0.5rem 1rem;
  }
  nav > a {
    font-size: 1.5rem;
  }
  nav .flex {
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem;
  }
  nav .flex a {
    font-size: 0.8rem;
  }
}
</style>
