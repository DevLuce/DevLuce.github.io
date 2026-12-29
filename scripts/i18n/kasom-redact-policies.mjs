/** Kasom Redact — privacy and support pages (English, Korean). Trusted HTML, written by hand.
 *  EFFECTIVE_DATE: change both lines to the day the page goes live, then run scripts/build-kasom-redact.mjs. */
const EFFECTIVE_DATE = {
  en: "December 29, 2026",
  ko: "2026년 12월 29일",
};
const MAIL = '<a href="mailto:devluce.studio@gmail.com">devluce.studio@gmail.com</a>';

export const POLICIES = {
  en: {
    toolLink: "Browser tool", skip: "Skip to content",
    privacy: {
      short: "Privacy", title: "Privacy Policy — Kasom Redact",
      description: "How the Kasom Redact browser tool and Mac app handle your files. Files are processed on your device and are not uploaded.",
      html: `
<h1>Kasom Redact Privacy Policy</h1>
<p>Effective date: ${EFFECTIVE_DATE.en} · DevLuce Studio</p>
<p>Kasom Redact has two parts: a tool on this website, and a Mac app that is still in the works. They handle your files in different places, so they are described separately.</p>
<h2>1. The browser tool</h2>
<h3>Your files</h3>
<ul>
<li>PDFs and images are opened, searched, covered, and saved inside your browser tab. Their contents, file names, and the text found in them are not sent to us or anyone else.</li>
<li>Reading text (OCR) also runs in your browser. When you ask for it, the browser downloads the reader and one language file from this website. Your page is not part of that request.</li>
<li>The open file is kept in memory only. It is gone when you close or reload the tab. The new file is saved where your browser puts downloads.</li>
</ul>
<h3>Cookies, storage, and analytics</h3>
<ul>
<li>These pages set no cookies and save nothing in browser storage such as localStorage or IndexedDB. Other pages on this site may remember the language you picked, and these pages read that choice to show the right language.</li>
<li>There is no visit analytics, no advertising, and no counting of what you do in the tool.</li>
<li>Your browser may keep copies of page files such as scripts and pictures, as it does for any website. Your documents are not among them.</li>
</ul>
<h3>Our web host</h3>
<p>The website is hosted on Firebase Hosting by Google. As with any website, the host receives technical details of each page request, such as your IP address and browser type, to deliver the page and prevent abuse. See <a href="https://firebase.google.com/support/privacy" rel="noopener noreferrer">Privacy and Security in Firebase</a>.</p>
<h2>2. The Mac app (in the works)</h2>
<ul>
<li>The app collects no data. It has no network access, no accounts, no advertising, and no analytics.</li>
<li>Your documents, the words you choose to hide, and your settings stay on your Mac.</li>
<li>Copies of the redacted files you save stay in the app's own folder. Copies of files you send to Kasom Compress go to a folder shared by the Kasom apps and are deleted once Compress receives them. Copies older than 24 hours are deleted the next time you open the app.</li>
</ul>
<h2>3. If you email us</h2>
<p>We receive your address and whatever you write or attach, and use it only to answer you. Please do not attach documents that contain personal information.</p>
<h2>4. Changes and contact</h2>
<p>If this policy changes, we will update this page and its effective date. Questions: ${MAIL}</p>`,
    },
    support: {
      short: "Support", title: "Support — Kasom Redact",
      description: "How to redact a PDF or image in your browser, what is suggested automatically, what is checked when you save, and answers about the Mac app.",
      html: `
<h1>Kasom Redact Support</h1>
<p>Questions or problems? Write to ${MAIL}. Please don't attach documents that contain personal information.</p>
<h2>Using the browser tool</h2>
<ol>
<li>Drop in one PDF of up to 5 pages, or one PNG, JPG, or WebP image. You can also try the sample contract.</li>
<li>Tick the suggestions you want to hide. Drag over anything else, such as names, signatures, and stamps.</li>
<li>Choose Check pages and save, look at every page, then save the new file.</li>
</ol>
<h3>What is suggested</h3>
<p>The browser tool suggests email addresses and phone numbers. It does not find names, postal addresses, ID numbers, card numbers, signatures, or faces. It can also miss emails and phone numbers, so check each page yourself.</p>
<h3>Scans and photos</h3>
<p>Text in a scan or photo is not searched until you choose Read this page. Pick the document's main language first. The Korean reader can't read Latin letters, so read the page again in English to find email addresses.</p>
<h3>What is checked when you save</h3>
<p>Every page of a new PDF is a picture. Before it is saved, the tool opens the new PDF again and checks that it holds no text that can be copied, no notes, no form fields, no attachments, and no file info. If something is left, the file is not saved. The check can't tell whether you missed something: whatever you didn't cover is still visible.</p>
<h3>Notes, links, and form fields</h3>
<p>Notes, links, and text typed into form fields are not carried into the new file. If a form's answers must stay visible, print the form to a PDF first and open that copy.</p>
<h3>PDFs with a password</h3>
<p>Open the PDF with its password in your PDF app, save a copy without a password, and use that copy.</p>
<h3>Why is the new file larger?</h3>
<p>Pages are saved as pictures without quality loss, so that the edges of covered areas stay exact. Pages with photos or color scans can become much larger. <a href="/kasom-compress/?lang=en">Kasom Compress</a> can make files smaller.</p>
<p>The browser tool saves every image as PNG. The Mac app saves WebP images as PNG.</p>
<h2>The Mac app (in the works)</h2>
<h3>What it finds, and what it doesn't</h3>
<p>The app suggests emails, phone numbers, card numbers, IBANs, passport numbers, Korean and Japanese ID numbers, US Social Security numbers, API keys, and faces. Korean, Japanese, and Chinese names are not found automatically, and German and Spanish street addresses may be missed. Type in a name once to find and hide it in the text of all open files. Text inside pictures on pages that aren't scans isn't searched.</p>
<h3>Some pages couldn't be read</h3>
<p>Text reading can stop when your Mac is almost out of storage. Make some room, quit Kasom Redact, and open the file again.</p>
<h3>To Remove and To Check</h3>
<p>To Remove lists items that will be removed when you save. To Check lists items the app is less sure about, such as bank accounts, addresses, and names. They stay in the file unless you select them.</p>
<h3>What is checked after saving</h3>
<p>The app opens the new file again and checks for the text you removed, file info, notes, and original images. If anything is left, the file is discarded and the app shows which page to fix. Items you didn't select are still in the file.</p>
<h3>Filled-in form fields and passwords</h3>
<p>Notes, links, bookmarks, and filled-in form fields are not carried into the new file. For a PDF with a password, save a copy without the password first.</p>
<h3>If you already have Kasom Compress</h3>
<p>If you got Kasom Compress before, it may not lower the bundle amount. You can get Kasom Redact on its own once it is out. To reinstall Kasom Compress, open your App Store purchases.</p>`,
    },
  },
  ko: {
    toolLink: "브라우저 도구", skip: "본문으로 건너뛰기",
    privacy: {
      short: "개인정보처리방침", title: "개인정보처리방침 — Kasom Redact",
      description: "Kasom Redact 브라우저 도구와 Mac 앱이 파일을 다루는 방식을 설명합니다. 파일은 기기 안에서 처리하며 올리지 않습니다.",
      html: `
<h1>Kasom Redact 개인정보처리방침</h1>
<p>시행일: ${EFFECTIVE_DATE.ko} · DevLuce Studio</p>
<p>Kasom Redact는 이 웹사이트의 브라우저 도구와, 지금 준비 중인 Mac 앱으로 나뉩니다. 파일을 다루는 곳이 서로 달라 따로 설명합니다.</p>
<h2>1. 브라우저 도구</h2>
<h3>파일</h3>
<ul>
<li>PDF와 이미지를 열고, 찾고, 가리고, 저장하는 일은 모두 브라우저 탭 안에서 합니다. 파일 내용, 파일 이름, 찾은 글자는 저희에게도 다른 곳에도 보내지 않습니다.</li>
<li>글자 읽기(OCR)도 브라우저 안에서 합니다. 사용자가 요청하면 브라우저가 읽기 도구와 언어 파일 하나를 이 웹사이트에서 내려받습니다. 이때 문서 내용은 보내지 않습니다.</li>
<li>연 파일은 메모리에만 있고, 탭을 닫거나 새로 고치면 사라집니다. 새 파일은 브라우저의 다운로드 위치에 저장됩니다.</li>
</ul>
<h3>쿠키, 저장소, 방문 분석</h3>
<ul>
<li>이 페이지들은 쿠키를 만들지 않고, localStorage나 IndexedDB 같은 브라우저 저장소에 아무것도 저장하지 않습니다. 사이트의 다른 페이지에서 고른 언어가 저장되어 있으면, 알맞은 언어를 보여 주려고 그 값을 읽습니다.</li>
<li>방문 분석과 광고가 없고, 도구에서 무엇을 했는지 세지 않습니다.</li>
<li>다른 웹사이트와 마찬가지로 브라우저가 스크립트나 그림 같은 페이지 파일의 사본을 보관할 수 있습니다. 사용자의 문서는 여기에 들어가지 않습니다.</li>
</ul>
<h3>웹 호스팅</h3>
<p>이 웹사이트는 Google의 Firebase Hosting에서 운영합니다. 다른 웹사이트와 마찬가지로, 호스팅 업체는 페이지를 보내고 악용을 막기 위해 IP 주소와 브라우저 종류 같은 접속 정보를 받습니다. 자세한 내용은 <a href="https://firebase.google.com/support/privacy" rel="noopener noreferrer">Firebase의 개인정보 보호 및 보안</a>에서 볼 수 있습니다.</p>
<h2>2. Mac 앱 (준비 중)</h2>
<ul>
<li>앱은 데이터를 수집하지 않습니다. 네트워크 권한, 계정, 광고, 분석 기능이 없습니다.</li>
<li>문서, 가릴 단어, 설정은 사용자의 Mac에만 있습니다.</li>
<li>가려서 저장한 파일의 사본이 앱 전용 폴더에 남습니다. Kasom Compress로 보낸 파일의 사본은 Kasom 앱들이 함께 쓰는 폴더에 두고, Compress가 받으면 지웁니다. 24시간이 지난 사본은 다음에 앱을 열 때 지웁니다.</li>
</ul>
<h2>3. 이메일로 문의할 때</h2>
<p>보낸 사람의 주소와 적거나 첨부한 내용을 받게 되며, 답변하는 데에만 씁니다. 개인정보가 든 문서는 첨부하지 마세요.</p>
<h2>4. 변경과 문의</h2>
<p>이 방침이 바뀌면 이 페이지의 내용과 시행일을 고칩니다. 문의: ${MAIL}</p>`,
    },
    support: {
      short: "지원", title: "지원 — Kasom Redact",
      description: "브라우저에서 PDF와 이미지를 가리는 방법, 자동으로 제안하는 항목, 저장할 때 검사하는 범위, Mac 앱 안내를 확인하세요.",
      html: `
<h1>Kasom Redact 지원</h1>
<p>궁금한 점이나 문제가 있으면 ${MAIL}으로 보내 주세요. 개인정보가 든 문서는 첨부하지 마세요.</p>
<h2>브라우저 도구 쓰는 방법</h2>
<ol>
<li>5쪽 이하 PDF 1개나 PNG, JPG, WebP 이미지 1장을 넣습니다. 샘플 계약서로 먼저 해 볼 수도 있습니다.</li>
<li>제안 중에서 가릴 항목에 체크합니다. 이름, 서명, 도장처럼 제안에 없는 것은 끌어서 표시합니다.</li>
<li>‘쪽 확인하고 저장’을 누르고, 모든 쪽을 살펴본 뒤 새 파일을 저장합니다.</li>
</ol>
<h3>자동으로 제안하는 항목</h3>
<p>브라우저 도구는 이메일 주소와 전화번호를 제안합니다. 이름, 주소, 주민번호, 카드번호, 서명, 얼굴은 찾지 않습니다. 이메일과 전화번호도 빠뜨릴 수 있으니 쪽마다 직접 확인하세요.</p>
<h3>스캔 문서와 사진</h3>
<p>스캔이나 사진 속 글자는 ‘이 쪽 읽기’를 눌러야 찾습니다. 먼저 문서에 가장 많이 쓴 언어를 고르세요. 한국어로 읽을 때는 영문자를 읽지 못하므로, 이메일 주소를 찾으려면 ‘English’로 한 번 더 읽어 주세요.</p>
<h3>저장할 때 검사하는 범위</h3>
<p>새 PDF는 모든 쪽이 그림입니다. 저장하기 직전에 새 PDF를 다시 열어 복사할 수 있는 글자, 메모, 입력칸, 첨부 파일, 파일 정보가 없는지 검사하고, 남은 것이 있으면 저장하지 않습니다. 가려야 할 것을 빠뜨렸는지는 검사로 알 수 없습니다. 가리지 않은 곳은 그대로 보입니다.</p>
<h3>메모, 링크, 입력칸</h3>
<p>메모, 링크, 입력칸에 쓴 내용은 새 파일에 들어가지 않습니다. 입력한 내용이 보여야 한다면, 먼저 그 문서를 PDF로 인쇄한 뒤 그 파일을 열어 주세요.</p>
<h3>암호가 걸린 PDF</h3>
<p>쓰시는 PDF 앱에서 암호를 넣어 연 뒤, 암호 없이 새로 저장한 파일을 쓰세요.</p>
<h3>새 파일이 더 큰 이유</h3>
<p>가린 자리의 경계가 흐려지지 않도록 화질 손실 없이 그림으로 저장합니다. 사진이나 컬러 스캔이 있는 쪽은 용량이 많이 늘 수 있습니다. <a href="/kasom-compress/ko/">Kasom Compress</a>로 용량을 줄일 수 있습니다.</p>
<p>브라우저 도구는 모든 이미지를 PNG로 저장합니다. Mac 앱은 WebP 이미지를 PNG로 저장합니다.</p>
<h2>Mac 앱 (준비 중)</h2>
<h3>자동으로 찾는 항목과 찾지 못하는 항목</h3>
<p>이메일, 전화번호, 주민번호, 사업자번호, 카드번호, 여권번호, IBAN, 일본 마이넘버, 미국 SSN, API 키, 얼굴을 찾아 제안합니다. 한국어, 일본어, 중국어 이름은 자동으로 찾지 못하고, 독일과 스페인의 주소는 빠질 수 있습니다. 이름을 한 번 넣으면 열어 둔 모든 파일의 글자에서 찾아 가립니다. 스캔이 아닌 쪽의 그림 속 글자는 찾지 않습니다.</p>
<h3>읽지 못한 쪽이 있다고 나올 때</h3>
<p>Mac의 저장 공간이 거의 없으면 글자 읽기가 멈출 수 있습니다. 공간을 비우고 Kasom Redact를 종료한 뒤 파일을 다시 열어 주세요.</p>
<h3>‘지울 항목’과 ‘확인 필요’</h3>
<p>‘지울 항목’은 저장할 때 지워집니다. ‘확인 필요’에는 계좌번호, 주소, 이름처럼 사람이 봐야 하는 항목이 있습니다. 직접 고르지 않으면 파일에 그대로 남습니다.</p>
<h3>저장한 뒤 검사하는 범위</h3>
<p>새 파일을 다시 열어 지운 글자, 파일 정보, 메모, 가리기 전 그림이 남았는지 검사합니다. 남은 것이 있으면 그 파일을 없애고 몇 쪽을 고쳐야 하는지 알려 줍니다. 고르지 않은 항목은 파일에 그대로 있습니다.</p>
<h3>입력칸과 암호</h3>
<p>메모, 링크, 책갈피, 입력칸에 쓴 내용은 새 파일에 들어가지 않습니다. 암호가 걸린 PDF는 암호 없이 새로 저장한 뒤 열어 주세요.</p>
<h3>Kasom Compress를 이미 받았다면</h3>
<p>전에 Kasom Compress를 받았어도 번들 금액이 줄지 않을 수 있습니다. 이때는 Kasom Redact가 나온 뒤 따로 사면 됩니다. Kasom Compress는 App Store의 구매 목록에서 다시 받을 수 있습니다.</p>`,
    },
  },
};
