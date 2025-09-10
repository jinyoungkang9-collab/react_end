
const Link = () => {
  
  document.querySelectorAll('a[href^="#"]').forEach((el)=>{
    el.addEventListener("click", function(e){
      e.preventDefault(); 

      const targetId =this.getAttribute("href"); 
      // 네비게이션에서 Site를 클릭했을 때 site의 아이디값을 targetId에 넣어 줘라

      const targetElement = document.querySelector(targetId); 

      if(targetElement){
        targetElement.scrollIntoView({ behavior: 'smooth'});
      }

     }); 

  }); 
}

export default Link

// a[href^="#"] : a테그 중에서 속성값이 href다음에 "=#"으로 시작하는 값을 가져오는 명령어 
// el: a[href^="#"] 하나하나 선택 


