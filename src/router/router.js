import { createRouter, createWebHistory } from "vue-router";
import CustomError from "../pages/errors/CustomError.vue";
import PostIndex from "../pages/posts/PostIndex.vue";
import SignUp from "../pages/users/SignUp.vue";
import Login from "../pages/auth/Login.vue";
import PostShow from "../pages/posts/PostShow.vue";
import { useAuthStore } from "../store/useAuthStore.js"; // 가져오기만 함 → 위에 써도 됨



/**
 * 라우트의 접근 권한 정보 생성
 * @param {boolean} requiresAuth 반드시 로그인해야 열 수 있는 화면인지(true: 로그인 필요)
 * @param {boolean} isGuestOnly  반드시 로그인 하지 않아야 열 수 있는 화면인지 (true: 비로그인 전용)
 * @returns {{requiresAuth: boolean, isGuestOnly: boolean}} meta
 */

const createRouteMeta = (requiresAuth,isGuestOnly) =>{
  return{
    requiresAuth, //로그인만 들어갈수있다 설정
    isGuestOnly // 비로그인만 들어갈수있다 설정 ex) 회원가입.
  } //순서성은 필요없다?
}

// ui를 나타내는게 아니라 어떤 컴포넌트를 연결할것인지 만드는거 로직적인 그래서 vue파일로 만드는게 아니라고함.
const routes = [
  {
    path: '/',
    // component: PostIndex, 가 아닌
    redirect: '/posts', //재연결할 path를 지정함 //기본으로 이제 게시글목록으로 들어오게 할수있음!  => `path`로 설정된 경로로 이동할 때, `redirect`에 설정도니 경로로 재연결 시켜주는 속성
    meta: createRouteMeta(false,false),//(requiresAuth->false,isGuestOnly->false)
  },
  // ---------------
  // 인증 관련
  // ---------------
  {
    path: '/login',
    component:  Login,
    meta: createRouteMeta(false,true), //(requiresAuth->false,isGuestOnly->true)
  },
  // ---------------
  // 유저 관련
  // ---------------
  {
    path : '/sign-up',
    component: SignUp,
    meta: createRouteMeta(false,true),//(requiresAuth->false,isGuestOnly->true)
  },
  // ---------------
  // 게시글 관련
  // ---------------
  {  // 게시글 목록
    path: '/posts', // localhost로 접속하는 경로  => 라우팅 경로 설정 
    component: PostIndex, // 어느한 경로로 왔을때 연결한 컴포넌트로 출력 => 해당 경로로 이동할 때 렌더링할 컴포넌트 지정
    //자동경로가 안뜨면 단축키 ctrl + sapce 해야함!
    meta: createRouteMeta(false,false),//(requiresAuth->false,isGuestOnly->false)
  },

  {
    path: '/posts/:id',  // 게시글 상세
    component: PostShow,
    meta: createRouteMeta(true,false),//(requiresAuth->true,isGuestOnly->false)
  },
  // ---------------
  // 에러 관련
  // ---------------
  {
    path: '/errors',
    component: CustomError,
    meta: createRouteMeta(false,false),//(requiresAuth->false,isGuestOnly->false)
  },
];

//라우터 인스턴스 생성
const router = createRouter({
  history: createWebHistory(),
  routes,
  //routes: routes, // 우리가 만든 'const routes '를 가 routes 변수와 속성명이랑 같으면 생략이 가능함!! 자바스크립트 문법임.   
}); // 모르면 외우래 ㅠ 이거 고정임!!

//네비게이션 가드 : Vue Router에서 각 네비게이션들에 특정 로직을 실행하고 싶을 때
router.beforeEach(async (to,from, next)=>{
  // 바깥에 쓰면 Pinia가 등록되기 전에 실행돼서 에러 → 화면을 옮길 때 실행되는 안쪽에 쓴다
  //to: 내가어디로 이동할 정보?,from: 어디서로부터 왓음?, next:네비게이션 가드 다음가드처리 실행하고싶을때
  
  //로그인됫는지 안됫는지 알수잇는곳 authStore에서 가져오면됨
  // 왜 바깥이 아니라 여기(안쪽)에 쓰나? → 실행되는 때가 다르기 때문
  // 바깥: main.js가 이 파일을 가져올 때 바로 실행됨 → Pinia 등록(.use(createPinia())) 전이라 에러
  // 안쪽: 화면을 옮길 때 실행됨 → Pinia가 이미 준비되어 있어서 사용 가능
  const authStore = useAuthStore();

  // AccessToken(인증)이 없을 때 && 토큰 재발급 시도를 한번도 하지 않았을 때(useAuthStore.js->useAuthStore) -> 토큰 재발급 요청 시도
  if (!authStore.isLoggedIn && !authStore.isReissued ) {
    // 토큰 재발급 처리가 실패해도 오류처리를 하지않고, 비로그인 상태로 후속처리 진행
    await authStore.reissue();

    
  }


  
  // 인증이 필요한 페이지인데,로그인이 안된 경우 -> 이때는 로그인페이지로 이동 해주면 됨 
  if(to.meta.requiresAuth && !authStore.isLoggedIn) { 
// to.meta.requiresAuth -> 로그인이 필요한 페이지다!  &&  !authStore.isLoggedIn -> 로그인이 "안" 되어 있는지 확인
    return next({ //안되어잇으면 여기로 이동
      path: '/login'
    });

  }
  //게스트만 접근 가능한 페이지인데, 로그인 중인 경우 -> 메인 페이지로 이동
  if(to.meta.isGuestOnly && authStore.isLoggedIn){
    return next({
      path: '/'
    })
  }
  //나머지는 통과
  next();
});


export default router; // 딱1개만 내보낼께 : router를
