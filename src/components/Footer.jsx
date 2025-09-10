import React from 'react'

const Footer = () => {
  return (
    <section id='footer' role='contentinfo'>
      <div className="footer_inner">
        <div className="footer_text">
          <span>jiheekang</span>
          <span>jiheekang@gmail.com</span>
        </div>
        <div className="footer_infor">
          <div className="left">
            <div className="title">
              <a href="/">sign up</a>
            </div>
            <p>회원가입을 하시면 댓글과 게시판의 기능을 사용할 수 있어요.</p>
          </div>
          <div className="right">
            <h3>
              <ul>
                <li>
                  <a href="/">1차 포트폴리오</a>
                  <em>클릭하시면 1차 포트폴리오로 이동할 수 있습니다.</em>
                </li>
                <li>
                  <a href="/">1차 포트폴리오</a>
                  <em>클릭하시면 2차 포트폴리오로 이동할 수 있습니다.</em>
                </li>
                <li>
                  <a href="choa2378.dothome.co.kr/jangin">팀프로젝트</a>
                  <em>클릭하시면 팀 프로젝트로 이동할 수 있습니다.</em>
                </li>
                <li>
                  <a href="https://github.com/">github</a>
                  <em>클릭하시면 github 로 이동하여 코딩을 다운받을 수 있습니다.</em>
                </li>
                <li>
                  <a href="https://gsap.com/">GSAP</a>
                  <em>클릭하시면 GSAP 웹 페이지로 이동하여 코딩을 다운받을 수 있습니다.</em>
                </li>
                <li>
                  <a href="https://ko.react.dev/">REACT</a>
                  <em>클릭하시면 REACT로 작성한 웹 페이지로 이동하실 수 있습니다.</em>
                </li>
              </ul>
            </h3>
          </div>
        </div>
        <div className="footer_bottom">
          &copy; jiheekang@gmail.com <br />
          이싸이트는 포트폴리오용으로 상업용으로 사용되지 않습니다. 
           <br />
           참조싸이트 쭉~~ 가입해 주세요. 
        </div>
      </div>
    </section>
  )
}

export default Footer