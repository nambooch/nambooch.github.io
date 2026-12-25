/* 블루 신뢰형 테마 보조 (2026-12-26)
   - 상단 공지 띠: #sermon의 제목·날짜를 읽어 자동으로 채운다(매주 따로 고칠 필요 없음).
   - 설교 영상 그림: 영상 링크(youtu.be/ID)에서 유튜브 썸네일을 자동으로 가져온다.
   - 오른쪽 아래 바로가기(전화·유튜브). */
document.addEventListener('DOMContentLoaded', function () {
  var s = document.getElementById('sermon');
  if (s) {
    var title = s.querySelector('p[style*="font-size:46px"]');
    var date = s.querySelector('p[style*="font-size:15px"]');
    if (title) {
      var bar = document.createElement('div');
      bar.className = 'nb-notice';
      bar.innerHTML = '<span>이번 주 말씀 <b></b></span><a href="#sermon">말씀 보기 →</a>';
      bar.querySelector('b').textContent = '「' + title.textContent.trim() + '」' + (date ? ' · ' + date.textContent.trim().replace(/\s*주일.*$/, '') : '');
      document.body.firstElementChild.insertBefore(bar, document.body.firstElementChild.firstChild);
    }
    var v = s.querySelector('a[aria-label]');
    var m = v && v.href.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/);
    var img = v && v.querySelector('img');
    if (m && img) {
      var t = new Image();
      t.onload = function () { if (t.naturalWidth > 200) { img.src = t.src; img.alt = '이번 주 설교 영상'; } };
      t.src = 'https://i.ytimg.com/vi/' + m[1] + '/maxresdefault.jpg';
    }
  }
  var f = document.createElement('div');
  f.className = 'nb-float';
  f.innerHTML =
    '<a class="yt" href="https://www.youtube.com/channel/UC4Aq0rsVCinCUPdvTBV_bfQ" aria-label="유튜브 설교 방송"><svg width="18" height="18" viewBox="0 0 16 16" fill="#fff" aria-hidden="true"><path d="M4 2.5v11l9-5.5z"/></svg><span>설교 방송</span></a>' +
    '<a class="tel" href="tel:0556410691" aria-label="교회로 전화"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg><span>전화 문의</span></a>';
  document.body.appendChild(f);
});
