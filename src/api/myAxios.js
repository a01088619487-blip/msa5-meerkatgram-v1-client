import axios from "axios";

// axios.get('http://localhost:8080/api/posts') 이러한 중복되는 설정들을 잡고 갈거임 그래서 이건 아님
// 저 3번줄을 만들엇을때 import 가 생김
// axios 객체를 우리용으로 새로 만들거다 
// 저장할 변수를 만든다
const myAxios = axios.create({
// 우리용 axios
  baseURL: import.meta.env.VITE_API_SERVER_URL, //Aixos 호출시 , url 가장 앞에 내가 설정한값을(점밀사?) 접두사로 붙인다
  //  baseURL:'aa'일시 "posts"요청시 aa/post 로 자동으로 붙여줌 자동으로 도메인이 들어감
  // 접근할때 주의 사항이 있는가?에 대해 궁금증이 생김 
  // ?? import.meta.env.VITE_API_SERVER_URL 이게  프론트에서 비공개 해야하는 값들을 숨겨주는 거라고 함 (환경변수) 
  // 도메인이 중복되니깐 기본주소를 ㅁㅣ리 등록하는?


  //우리가 요청을 보낼때 데이터를 셋팅해주는 js방식
  // 예외적으로 파일 전송할때 멀티파트 로 전송한다함 
  // 그렇지만 기본방식으로 사용할꺼라 js방식으로 'headers' 사용할거임 
  // headers셋팅 : 우리가 보내는 요청이 어떠한 정보를 갖고잇는 방식?  
  headers:{
    'Content-Type':'application/json', //우리가 요청 보낼때 당신이 필요한 데이터를 어떠한 형태로 보낼껍니다 라는 json 속성
  },

  //크로스 도메인(서로 다른 도메인)에 요청을 보낼때,
  // credental 정보를 담아서 보낼지 여부를 설정
  // Credentials민감한 정보 ,credental 정보: cookies, Header Authorization항목
  withCredentials:true, // Header Authorization이 fals로 되어잇으면 정보를통신이 안되는거
  // 현재는 트루로햇으니 트루일때만 정보가 오고 가게..?
  // fals 일때 토큰 정보가 백앤드로 안넘어가면 계속 돌게된다??
  // 추후에 쿠키 개발할때 다시 설명해주신다고 하심. .그래도 나는 지금도 궁금한뒈..사진4번

});
 //TODO : 인터셉터 기능 22일에 진행 
export default myAxios;
// 이걸 반드시 해야지 내보진다고함! 왜!? 
