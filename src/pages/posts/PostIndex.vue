<script setup >
import { onBeforeMount } from 'vue';
import { RouterLink } from 'vue-router';
import myAxios from '../../api/myAxios.js';

const getPagination = async() =>{
  //비동기처리
  try {
    const response = await myAxios.get('/api/posts');
    console.log(response);  
  } catch (error) {
    console.error(error);
  }
} 
// 코드 설명좀..

// -------------------
// 라이프 사이클 훅스
// -------------------
onBeforeMount(getPagination);// 함수!


</script>


<template>
  <main class="page">
    
    <!-- 여기서부턴 자식 style -->
    <div class="post-grid">
      <RouterLink class="post-thumb" to="/posts/1">
        <img src="" alt="">
      </RouterLink>

      <RouterLink class="post-thumb" to="/posts/2">
        <img src="" alt="">
      </RouterLink>
      
      <RouterLink class="post-thumb" to="/posts/3">
        <img src="" alt="">
      </RouterLink>
      
      <RouterLink class="post-thumb" to="/posts/4">
        <img src="" alt="">
      </RouterLink>

    </div>
    <div class="more">
      <button class="btn btn-outline">더 보기</button>

    </div>
  </main>
</template>

<style scoped>

.post-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-2);
}
.post-thumb {
  display: block;
  aspect-ratio: 1 / 1;
  border-radius: var(--radius);
  overflow: hidden;
  text-decoration: none;
}
.post-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: var(--color-surface);
}
.more {
  display: flex;
  justify-content: center;
  margin-top: var(--space-5);
}

/* 화면 폭 768px 이상 */
@media (min-width: 768px) {
  .post-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: var(--space-3);
  }
}
</style>
