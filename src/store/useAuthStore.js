import { defineStore } from "pinia";
import { ref } from "vue";
//defineStore 함수
export const useAuthStore = defineStore('authStore',()=>{
  //authStore use를 안붙여도됨 피니아에서 사용하는거라서? 맞나? 근데 흠.잘모르겟네

  // 1. State : 모든 컴포넌트가 공유하는 중앙 데이터 
  const isLoggedIn = ref(false); // 로그인 안된 사람 컷!
  const accessToken = ref('');
  const userInfor = ref(null); // 이번엔 ref([]) 이 아닌가 사진2번의 드래그 한 부분을 넣기때문에! 그래서 null이라고하고함..


  // 2. Getters : state를 기반으로 계산된 파생 데이터 



  // 3. Actions : Stste를 변경하거나 비즈니스 로직 처리를 담당하는 메소드 → 함수를 만들지만 역할이 다르다 
  // Getters 보다 먼저 만듦.. 왜?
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

  return{
    // State
    //1,2,3 을 하나하나 넣어주면된다고함
    isLoggedIn,
    accessToken,
    userInfor,

    // Getters

    // Actions
    clearAuthStore,
    setAuthState,
  }

});
