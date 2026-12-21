import { defineStore } from "pinia";
import { ref } from "vue";
import myAxios from "../api/myAxios";
//defineStore 함수
export const useAuthStore = defineStore('authStore',()=>{

  // 1. State : 모든 컴포넌트가 공유하는 중앙 데이터 
  const isLoggedIn = ref(false); // 로그인 안된 사람 컷!
  const accessToken = ref('');
  const userInfor = ref(null); // 이번엔 ref([]) 이 아닌가 사진2번의 드래그 한 부분을 넣기때문에! 그래서 null이라고하고함..
  const isReissued = ref(false); // 화면을 처음 불러온뒤 한번이라도 토큰 재발급 시도 여부를 저장하는 플래그




  // 2. Getters : state를 기반으로 계산된 파생 데이터 



  // 3. Actions : Stste를 변경하거나 비즈니스 로직 처리를 담당하는 메소드 → 함수를 만들지만 역할이 다르다 
  const clearAuthStore = () =>{
    isLoggedIn.value = false;
    accessToken.value = '';
    userInfor.value = null;

  }
  /**
   * // 로그인 결과를 State에 저장하는 메소드   , 파라미터
   * @param {object} newuserInfor  - (prrameter) userInfor : object
   * @param {string} newaccessToken - (prrameter) accessToken : string
   */
  //ex)화재발새시 엔더링 하는장식
  const setAuthState  = (newuserInfor, newaccessToken) =>{ 
  
    //현재 포스트맨으로 결과 보면 파라미터2개 가 있는걸 확인해서 2개 만들기로함
    accessToken.value = newaccessToken;
    userInfor.value = newuserInfor; // 이두코드가 위아래 위치가 바껴도 상관없다
    isLoggedIn.value =true; 
    
  }

  /**
   *isReissued: 토큰 재발급 요청의 성공·실패와 관계없이, 요청을 한 번이라도 시도했는지 기록하는 플래그
   *토큰 재발급 시도 여부 플래그: 화면을 불러온 후 토큰 재발급을 한 번이라도 시도했는지 기록하는 값
   *false: 아직 재발급을 시도하지 않음
   *true: 재발급을 한 번 이상 시도함
   */
  
  const reissue = async ()=>{
    try {
      //백엔드로 요청보내면된다
      const respones = await myAxios.post('/api/auth/reissue-token'); //로그인햇던거랑 같은 결과를 볼수있으면 사진1번
      accessToken.value= respones.data.payload.accessToken;
      userInfor.value = respones.data.payload.user;
      isLoggedIn.value=true;   // 로그인 했을때 똑같은 처리를 한다 Login.vue에 있는 로그인 API호출과 같다고하심.
    } catch (error) {
      console.error(error); //추후에 에러 페이지 작성할 예정 
    } finally{
      isReissued.value = true; // 사용하고자 하는 역할이 토큰 재발급 시도여부를 물어보는거라.. 성공햇는지 실패햇는지 중요하지않고 한번이라도 보냇느냐 안보냇냐 라는 플래그 저장
      // 왜함?: 다시 reissued를 보내봣자 실패한것을 다시 보내봣자 필요가 있느냐? 없으니 true로... 그이후 부터는 라우터에 리슈드가 false 일때만 재발급 요청으로 갈거라서!
    
    }
  
  }


  return{
    // State
    //1,2,3 을 하나하나 넣어주면된다고함
    isLoggedIn,
    accessToken,
    userInfor,
    isReissued,

    // Getters

    // Actions
    clearAuthStore,
    setAuthState,
    reissue,
  }

});
