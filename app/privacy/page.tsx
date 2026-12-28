import type { Metadata } from "next";
import { LegalPage, LEGAL_DATE } from "../legal/legal-page";
import { SUGGEST_FORM } from "../links";

const description = "순위ZIP이 어떤 정보를 어떤 목적으로 다루는지, 쿠키와 이용 통계를 거부하는 방법을 안내합니다.";

export const metadata: Metadata = {
  title: "개인정보 처리방침 | 순위ZIP",
  description,
  alternates: { canonical: "privacy/" },
  openGraph: { title: "개인정보 처리방침", description, type: "article", locale: "ko_KR", siteName: "순위ZIP", url: "privacy/" },
};

export default function Privacy() {
  return (
    <LegalPage title="개인정보 처리방침">
      <p>
        순위ZIP(이하 &lsquo;서비스&rsquo;)은 회원가입 없이 이용하는 순위 정보 서비스입니다. 이름, 연락처처럼 개인을 직접 알아볼 수 있는 정보를 요구하지 않으며, 서비스 운영에 필요한 최소한의 정보만 다룹니다. 이 방침은 「개인정보 보호법」에 따라 서비스가 다루는 정보와 이용자의 권리를 안내합니다.
      </p>

      <h2>1. 다루는 정보와 목적</h2>
      <div className="legal-table">
        <table>
          <thead>
            <tr><th>구분</th><th>항목</th><th>목적</th><th>수집 방법</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>이용 통계</td>
              <td>방문한 페이지, 머문 시간, 누른 링크, 유입 경로, 기기·브라우저 종류, 대략적인 지역, 쿠키에 담긴 임의의 식별값</td>
              <td>이용 현황 파악, 화면과 콘텐츠 개선</td>
              <td>서비스 이용 중 자동 수집</td>
            </tr>
            <tr>
              <td>순위 제안·문의</td>
              <td>제안 양식에 직접 적은 내용</td>
              <td>제안 검토와 서비스 반영, 문의 답변</td>
              <td>이용자가 양식에 입력</td>
            </tr>
            <tr>
              <td>접속 기록</td>
              <td>IP 주소, 접속 일시, 브라우저 정보</td>
              <td>서비스 제공과 안정적인 운영</td>
              <td>접속 과정에서 자동 생성</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>서비스는 주민등록번호 같은 고유식별정보와 민감정보를 수집하지 않습니다. 제안 양식에는 개인정보를 적지 않아도 됩니다.</p>

      <h2>2. 보유 기간과 파기</h2>
      <ul>
        <li>이용 통계: 구글 애널리틱스 설정에 따른 기간(최대 14개월) 동안 보관한 뒤 자동으로 삭제됩니다.</li>
        <li>순위 제안·문의: 검토와 답변이 끝나면 지체 없이 삭제하며, 늦어도 접수한 날부터 1년 안에 삭제합니다.</li>
        <li>법령에서 보관 기간을 따로 정한 경우에는 그 기간 동안 보관합니다.</li>
      </ul>
      <p>보유 기간이 지나거나 목적을 달성한 정보는 복구할 수 없는 방법으로 삭제합니다.</p>

      <h2>3. 쿠키와 이용 통계</h2>
      <p>
        서비스는 이용 현황을 파악하려고 구글 애널리틱스와 구글 태그 관리자를 사용합니다. 이 도구는 브라우저에 쿠키를 저장하고, 어떤 화면을 보았는지와 어떤 링크를 눌렀는지를 개인을 알아볼 수 없는 형태로 집계합니다. 서비스는 이 정보를 맞춤형 광고에 사용하지 않습니다.
      </p>
      <p>이용 통계 수집을 원하지 않으면 다음 방법으로 거부할 수 있습니다. 거부해도 서비스는 그대로 이용할 수 있습니다.</p>
      <ul>
        <li>브라우저 설정에서 쿠키 저장을 차단하거나 저장된 쿠키를 삭제합니다.</li>
        <li>
          <a href="https://tools.google.com/dlpage/gaoptout?hl=ko" target="_blank" rel="noreferrer">구글 애널리틱스 차단 브라우저 부가기능</a>을 설치합니다.
        </li>
      </ul>
      <p>
        구글이 이 정보를 다루는 방식은 <a href="https://policies.google.com/technologies/partner-sites?hl=ko" target="_blank" rel="noreferrer">Google이 Google 서비스를 사용하는 웹사이트 또는 앱의 정보를 사용하는 방법</a>에서 확인할 수 있습니다.
      </p>

      <h2>4. 제3자 제공</h2>
      <p>서비스는 이용자의 정보를 제3자에게 제공하지 않습니다. 다만 법령에 근거가 있거나 수사기관이 법령에 정한 절차에 따라 요구하는 경우는 예외로 합니다.</p>

      <h2>5. 처리 위탁과 국외 이전</h2>
      <div className="legal-table">
        <table>
          <thead>
            <tr><th>받는 자</th><th>업무</th><th>이전 국가·시점·방법</th><th>보유 기간</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>Google LLC</td>
              <td>이용 통계 분석, 제안 양식 운영</td>
              <td>미국 등 구글 데이터센터가 있는 국가 · 서비스 이용 또는 양식 제출 시 · 암호화된 통신으로 전송</td>
              <td>위 2항의 기간</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        국외 이전을 원하지 않으면 위 3항의 방법으로 이용 통계 수집을 거부하거나 제안 양식을 제출하지 않으면 됩니다. 구글의 처리 방침은 <a href="https://policies.google.com/privacy?hl=ko" target="_blank" rel="noreferrer">Google 개인정보처리방침</a>에서 볼 수 있습니다.
      </p>
      <p>서비스 화면과 글꼴·이미지를 전송하는 과정에서 호스팅·콘텐츠 전송 사업자의 서버에 접속 기록이 남을 수 있습니다. 운영자는 이 기록을 따로 수집하거나 보관하지 않습니다.</p>

      <h2>6. 이용자의 권리</h2>
      <p>
        이용자는 자신의 정보에 대해 열람, 정정, 삭제, 처리 정지를 요청할 수 있습니다. 아래 문의 창구로 요청하면 지체 없이 처리합니다. 다만 이용 통계는 개인을 알아볼 수 없는 형태로 집계되어, 특정 이용자의 기록을 찾아 처리하기 어려울 수 있습니다.
      </p>
      <p>서비스는 만 14세 미만 아동의 개인정보를 따로 수집하지 않습니다.</p>

      <h2>7. 안전하게 관리하기 위한 조치</h2>
      <p>서비스는 수집하는 정보를 최소한으로 줄이고, 정보에 접근할 수 있는 권한을 운영자로 제한하며, 암호화된 연결로 서비스를 제공합니다.</p>

      <h2>8. 개인정보 보호책임자와 문의</h2>
      <ul>
        <li>개인정보 보호책임자: 순위ZIP 운영자</li>
        <li>
          문의: <a href={SUGGEST_FORM} target="_blank" rel="noreferrer">문의·제안 양식</a>
        </li>
      </ul>

      <h2>9. 권익 침해 구제</h2>
      <p>개인정보 침해로 상담이나 구제가 필요하면 아래 기관에 문의할 수 있습니다.</p>
      <ul>
        <li>개인정보침해신고센터: 국번 없이 118 (privacy.kisa.or.kr)</li>
        <li>개인정보분쟁조정위원회: 1833-6972 (www.kopico.go.kr)</li>
        <li>대검찰청: 국번 없이 1301 (www.spo.go.kr)</li>
        <li>경찰청: 국번 없이 182 (ecrm.police.go.kr)</li>
      </ul>

      <h2>10. 방침의 변경</h2>
      <p>이 방침은 {LEGAL_DATE}부터 적용합니다. 내용을 바꿀 때는 시행 7일 전부터 이 페이지에 알립니다.</p>
    </LegalPage>
  );
}
