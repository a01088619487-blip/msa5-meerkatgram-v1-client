<script setup>
import { onBeforeMount, ref } from 'vue';
import myAxios from '../../api/myAxios';
import { useRoute } from 'vue-router';
import { dateFormatToYYYYMMDDHHmm } from '../../utils/dateFormatter';
import loadFailedImg from '../../assets/common/load-failed.png';


//  useRoute(): 현재 활성화 된 라우트 정보를 가져올때 사용  
//  useRouter(): 페이지 이동과 같은 네비게이션을 제어할때 사용
const route = useRoute();



/** 이게 주소를 자동완성하는 설정.. 타입을 미리 정의해두고 
/**
 * 작성자 정보 (게시글, 댓글 공용)
 * @typedef {Object} Author
 * @property {number} id
 * @property {string} nickname
 * @property {string} profile
 */

/**
 * 댓글 정보
 * @typedef {Object} Comment
 * @property {number} id
 * @property {Author} author
 * @property {string} content
 * @property {string} createdAt
 */

/**
 * 게시글(payload) 정보
 * @typedef {Object} Post
 * @property {number} id
 * @property {string} content
 * @property {string | null} image - 이미지가 없을 수도 있다면 null 허용
 * @property {Author} author
 * @property {string} createdAt
 * @property {string} updatedAt
 * @property {number} likeCount
 * @property {boolean} liked
 * @property {Comment[]} comments
 */

/** @type {import('vue').Ref<Post | null>}
 * 근데 안할래 별도의 파일이 너무 많아.. =ㅅ=;;
 * 이걸 쓸빠에 타임스크립트를 쓰는게 좋다고하심 ??    */


const post = ref(null); // 객체이므로 null
//초기값이 정해져있는게 아니므로 null이다 이거에대해 추가 설명원함!



// const getPagination -> 이렇게 불러와서 사용할수 있지만  지금은 ㄴㄴ


//  handleImageLoadError에러 처리
const handleImageLoadError = (e) =>{
  e.target.onerror = null; // 대체 이미지도 실패할 경우 무한 루프 방지 처리
  e.target.src = loadFailedImg; // 대체 이미지 삽입
} 

// ---------------------
//  라이프 사이클 훅스 
// ---------------------

onBeforeMount(async() => {
  try {
    const id = route.params.id;
    const response = await myAxios.get(`/api/posts/${id}`); // '/api/posts/5'에서 변동
    // '' 홀따옴표에서 `` 백틱으로 도 바꿔줘야지 인식이 된다!
    post.value =response.data.payload;

  } catch (error) {
    console.error(error);
  }

}); 
// PostIndex  에 있는 onBeforeMount 와 다른 이유는
// 상세 페이지에는 외부에 불러 오는 처리가 여러번 호출할 이유가 없기때문에 딱 1번만 사용될 처리이므로!
// 여기 바로 요청하는 처리 


// Component 를 생성할때의 흐름 (코드)
// 1. 해당 컴포넌트의 script를 먼저 읽고 준비한다.
// 2. mount를 하기위한 template을 먼저 읽고 mount할 준비를 한다.
//    2-1 `onBeforeMount()`라이프 사이클 훅이 있다면, 해당 훅을 실행한다.(없으면 통과)
// 3.해당 templatedmf mount를 한다.



</script>


<template>
  <!-- router.js에 연결  확인완-->
<main class="page">
    <article  v-if="post" class="post-detail">
    <div class="post-image">
      <img 
      :src="post.image || loadFailedImg" alt="게시글 이미지"
      @error="handleImageLoadError">
      
      <!-- 뷰에서 대체 이미지의 대한 코드도 예시원하고 이 코드를 사용하는 이유와 다른코드 예시2버전도 원함! -->
    </div>
    <div class="post-body">
      <div class="post-meta">
        <div class="author-box">
          <img :src="post.author.profile" alt="" class="avatar">
            <!-- 주소를 지정할때 자동완성이 안나옴 공통 규격이 아니기 때문에 -->
          <div>
            <span class="post-author">{{post.author.nickname}}</span>
            <!-- <span class="post-date">{{ post.createdAt }}</span> 만들어둔걸로 형태 바꿀꺼임!-->
             <span class="post-date">{{dateFormatToYYYYMMDDHHmm(post.createdAt)}}</span>
          </div>
        </div>
        <div class="post-actions">
          <div class="like">
            <button class="btn btn-icon">
              <!-- <span class="icon icon-heart-outline" ></span> -->
              <!-- 좋아요 눌르면 outline 빼고 안눌러져잇으면 outline 넣으면 됨 이기능은 나중에 추가할 예정 -->
              <!-- 이걸 동적임으로 바꿔야 하므로  -->
              <span class="icon" :class="post.liked ? 'icon-heart' : 'icon-heart-outline'" ></span>
            </button>
            <span>{{post.likeCount}}</span>
          </div>
          <!--  TODO: 로그인 구현 후 유저의 권한에 따라 출력 여부 수정 작업 진행할것 -->
          <button class="btn btn-icon">
            <span class="icon icon-trash">
              <!-- 삭제 아이콘 (style.css 파일에 따로 있음!) 삭제 버튼?-->
            </span>
          </button>
        </div>
      </div>
      <p class="post-content">{{ post.content }}</p>

      <!-- TODO: 코멘트 추가 후 구현하기 -->
    </div>
  </article>
</main>
</template>



<!-- Style -->
<style scoped>
.post-detail {
  display: grid;
  gap: var(--space-4);
}
.post-body {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.post-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}
.post-author {
  font-weight: 700;
  margin-right: var(--space-2);
}
.post-date {
  font-size: var(--font-size-small);
  color: var(--color-text-sub);
}
.post-actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.post-content {
  margin: 0;
  white-space: pre-wrap;
}
.like {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-weight: 700;
}
.like-on {
  color: var(--color-accent);
}
.author-box {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

/* 화면 폭 768px 이상 화면으로  모바일? pc웹? 사이트로 보여줄것이냐? 
요즘 휴대폰 폰 화면이  460~80 정도면 
큰편인데 요즘 폴드 휴대폰 때문에.. 기본으로 테블릿 화면으로 기준으로*/

@media (min-width: 768px) {
  .post-detail {
    grid-template-columns: 1fr 1fr;
    align-items: start;
    gap: var(--space-5);
  }
}
</style>
