<script setup >
import { onBeforeMount, ref } from 'vue';
import { RouterLink } from 'vue-router';
import myAxios from '../../api/myAxios.js';

//데이터 바인딩 
const posts= ref([]); // 이것도 함수네.. 초기값 빈배열?
//게시글 데이터  포스트맨  배열을 담는 용도.(영상 33분)
  const nextPage = ref(0);        // 지금 몇 번째 페이지인지 (처음 0)
  const hasNext = ref(true);  // 다음 페이지가 있는지


const getPagination = async() =>{
  //비동기처리
  try {
      const params = {
    page: nextPage.value,
    };
    const response = await myAxios.get('/api/posts', { params });
    // const response = await myAxios.get('/api/posts');
   
    posts.value.push(...response.data.payload.posts);
    // posts.value = response.data.payload.posts; //해당 데이터 화면 출력 .-->이걸로인하여 트러블 슈팅 이 일어난것이다?? 그래서 이걸 바꿔서 할거임
    // posts.value.push(...response.data.payload.posts) 진행하고 const posts= ref([null]);로 바꿔서 일부러 에러 시연을 냇음 왜??? 흠 몰겟넹 몰보여주고시픈거엿징..
    //posts.value.push(...response.data.payload.posts); 이거에대한 코딩 설명원함.
    //이렇게 하면 트러블슈팅일어난것을 해결함! 더보기 버튼을 눌럿을때 사진을 계속 가져올수있게 된다!! 사진5번으로  더보기 눌럿을때 이러한 콘솔 로그를 확인할수잇음 
    //키벨류 중..포스트맨과 자바의계층을 햇갈리면 안된다.??.

    // response.data.payload// 이러한 값을 화면에 변수값을 받아야하므로 변수를 ..변화시켜서 템플릿쪽연동후 자동 리제널이 되도록 해야함. 이렇게 특정값이 바뀔때마다 화면 렌더링 처리를 해야함 -> 데이터 바인딩
    nextPage.value = response.data.payload.page + 1;
    hasNext.value = response.data.payload.hasNext;

    console.log(response);  
  } catch (error) {
    console.error(error);
  }
} 
// [코드 설명]
// - async () => {} : 비동기 함수. 안에서 await 를 쓸 수 있음
// - await myAxios.get('/api/posts') : 백엔드에 게시글 목록 요청, 응답 올 때까지 기다림
// - response.data 구조 (콘솔 확인 결과)
//     code: "00", message: "SUCCESS"
//     payload: { hasNext: true, page: 0, posts: [게시글 6개] }
//   -> 실제 게시글 배열은 response.data.payload.posts
// - try/catch : 요청 실패(서버 꺼짐, 404 등) 시 catch 에서 에러 출력

// -------------------
// 라이프 사이클 훅스
// -------------------
onBeforeMount(getPagination);// 함수!


</script>


<template>
  <main class="page">
    
    <!-- 여기서부턴 자식 style -->
    <div class="post-grid">
      <!-- 게시글 반복문 동영상 16분 포스트맨 캡쳐하기-->
      <div v-for="post in posts" :key="post.id">
      <RouterLink class="post-thumb" :to="`/posts/${post.id}`">
        <img :src="post.image" alt="">
      </RouterLink>
      </div>
<!--  위에 설정함으로써 지움. 
      <RouterLink class="post-thumb" to="/posts/2">
        <img src="" alt="">
      </RouterLink>
      
      <RouterLink class="post-thumb" to="/posts/3">
        <img src="" alt="">
      </RouterLink>
      
      <RouterLink class="post-thumb" to="/posts/4">
        <img src="" alt="">
      </RouterLink> -->

    </div>
    <div class="more">
      <button 
      v-if="hasNext"
      class="btn btn-outline"
       @click="getPagination()">더 보기</button>
     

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
