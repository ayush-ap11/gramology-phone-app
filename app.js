
const $=s=>document.querySelector(s);const app=$('#app');let page='video';let loginStep = 1;let loginPhone = '';
const farmers=['Suresh Yadav','Mohan Singh','Geeta Devi','Ramesh Pal','Anita Kumari','Vikram Verma','Pooja Sharma','Hari Om'];
const purchases=[['Suresh Yadav','Wheat (MSP) · 1,200 kg','₹28,800','Settled'],['Mohan Singh','Paddy · 2,400 kg','₹52,800','Processing'],['Pooja Sharma','Milk · 84 L','₹4,620','Settled'],['Ramesh Pal','Sugarcane · 5,500 kg','₹17,875','Settled']];
const tabs=[['home','Home','house'],['farmers','Farmers','users'],['payments','Payments','wallet'],['tickets','Tickets','life-buoy'],['more','More','ellipsis']];
function icon(n){return `<i data-lucide="${n}"></i>`}function head(t,sub='',right=''){return `<div class="head"><div><h1>${t}</h1>${sub?`<div class="muted">${sub}</div>`:''}</div>${right}</div>`}
function bottom(){const tabbar = document.getElementById('tabbar');if (page === 'login' || page === 'video') {tabbar.style.display = 'none';return;}tabbar.style.display = 'grid';document.getElementById('tabbar').innerHTML=tabs.map(t=>`<button class="tab ${page==t[0]?'active':''}" onclick="go('${t[0]}')">${icon(t[2])}<span>${t[1]}</span></button>`).join('');lucide.createIcons()}
function go(p){page=p;render();scrollTo(0,0)}
function home(){return `<section class="page home"><div class="hero"><div class="toprow"><div class="user"><div class="avatar">RK</div><div><div class="small">Namaste 🙏</div><b>Rajesh Kumar</b><div class="small">Sitapur, UP · Ace Leader</div></div></div><button onclick="go('notifications')" class="bell">${icon('bell')}<span class="dot">3</span></button></div><div class="hero-card"><div class="small">TOTAL DISBURSED · THIS MONTH</div><h1>₹36.50 L</h1><div>↗ +5.1% vs last month</div></div></div><div class="stats"><div class="stat"><span class="muted">Farmers</span><b>1,284</b><span class="up">+12.4%</span></div><div class="stat"><span class="muted">Purchases</span><b>₹48.20L</b><span class="up">+8.2%</span></div><div class="stat"><span class="muted">Open Tickets</span><b>7</b><span class="down">-2</span></div><div class="stat"><span class="muted">Commission</span><b>₹48,200</b><span class="up">+₹1.2K</span></div></div>${quick()}<div class="section-title"><h2>Monthly turnover</h2><span class="muted">₹ in thousands</span></div><div class="chart">${[50,80,65,94,72,110,90].map(h=>`<div class="bar" style="height:${h}px"></div>`).join('')}</div><div class="months"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span></div>${recent()}<div class="ecosys"><b class="green">5 PROJECTS · 1 ECOSYSTEM</b><h2>Farmer First — from loan to market.</h2><div class="chips"><span class="chip">USEME App</span><span class="chip">MAPPIN</span><span class="chip">Cashere</span><span class="chip">Shopping</span><span class="chip">Gramology</span></div></div></section>`}
function quick(){let a=[['sprout','Farmers'],['leaf','Purchases'],['wallet','Payments'],['truck','MAPPIN'],['flask-conical','Soil Tests'],['milk','Milk'],['banknote','Refunds'],['trending-up','Tickets']];return `<div class="section-title"><h2>Quick actions</h2></div><div class="actions">${a.map(x=>`<div class="act"><div class="ico">${icon(x[0])}</div>${x[1]}</div>`).join('')}</div>`}
function recent(){return `<div class="section-title"><h2>Recent purchases</h2><b class="green">View all</b></div><div class="card">${purchases.map(p=>`<div class="purchase"><div class="roundico">${icon('leaf')}</div><div><h3>${p[0]}</h3><div class="muted">${p[1]}</div></div><div class="amount">${p[2]}<br><span class="pill ${p[3]=='Processing'?'warn':''}">${p[3]}</span></div></div>`).join('')}</div>`}
function farmersPage(){return `<section class="page">${head('Farmers','8 connected in your network','<button class="add">'+icon('plus')+'</button>')}<div class="search">${icon('search')}<input placeholder="Search by name, village, ID"></div><div class="filters"><button class="f active">All</button><button class="f">Active</button><button class="f">Pending</button><button class="f">Inactive</button></div>${farmers.map((f,i)=>`<div class="farmer"><div class="farmer-top"><div class="initial">${f.split(' ').map(s=>s[0]).join('')}</div><div><h3>${f}</h3><div class="muted">⌖ ${['Khairabad','Mahmudabad','Biswan','Laharpur','Sidhauli','Misrikh'][i%6]} · ${['Wheat','Paddy','Mustard','Sugarcane','Vegetables','Maize'][i%6]} · ${(1.5+i*.9).toFixed(1)} ac</div></div><span class="pill ${i==2?'warn':i==5?'':' '}" style="margin-left:auto">${i==2?'Pending':i==5?'Inactive':'Active'}</span></div><div class="farmer-foot"><span>${icon('phone')} +91 98100${12345+i*1111}</span><span>ID F-${1042+i}</span></div></div>`).join('')}</section>`}
function payments(){let rows=[['check-circle','Suresh Yadav','Cashere · Today, 11:24','₹28,800','TXN-44211'],['check-circle','Pooja Sharma','Aadhaar ATM · Today, 09:02','₹4,620','TXN-44210'],['clock','Mohan Singh','Bank · Today, 08:40','₹52,800','TXN-44209'],['check-circle','Ramesh Pal','Cashere · Yesterday','₹17,875','TXN-44208'],['x-circle','Hari Om','Bank · Yesterday','₹12,500','TXN-44207'],['check-circle','Geeta Devi','Cashere · 2 days ago','₹42,120','TXN-44206']];return `<section class="page">${head('Payments','Cashere · Bank · Aadhaar ATM')}<div class="payhero"><div>TOTAL DISBURSED (MTD)</div><h2>₹36.50 L</h2><div class="split"><div class="glass">↗ Success<br><b>₹93.4K</b></div><div class="glass">↙ Pending<br><b>₹52.8K</b></div></div></div><div class="filters"><button class="f active">All</button><button class="f">Success</button><button class="f">Pending</button><button class="f">Failed</button></div><div class="card">${rows.map((r,i)=>`<div class="payrow"><span class="green">${icon(r[0])}</span><div><h3>${r[1]}</h3><div class="muted">${r[2]}</div></div><div class="amount">${r[3]}<br><span class="muted small">${r[4]}</span></div></div>`).join('')}</div><div class="ecosys" style="background:white;text-align:center;border-style:dashed"><span class="pill" style="background:#dff4ff;color:#087299">Powered by Cashere</span><p class="muted">Direct Aadhaar ATM & instant transfers to farmers.</p></div></section>`}
function tickets(){let t=['Soil test report delayed','MAPPIN truck not arrived','Payment held — clarification','Vermicompost kit damaged','Milk weight mismatch','Loan EMI receipt'];return `<section class="page">${head('Support Tickets','4 active','<button class="add">'+icon('plus')+'</button>')}<div class="filters"><button class="f active">All</button><button class="f">Open</button><button class="f">In Progress</button><button class="f">Resolved</button><button class="filter">${icon('sliders-horizontal')}</button></div>${t.map((x,i)=>`<div class="ticket"><div class="top"><span class="muted">TKT-${302-i}</span><span class="pill ${i>3?'':'warn'}">${i>3?'Resolved':i==0||i==3?'In Progress':'Open'}</span></div><h3>${x}</h3><div class="muted">${farmers[i]} · updated ${i?i+'h ago':'1h ago'}</div><div class="top"><div class="prio ${i==1||i==2?'high':i==3||i==5?'low':'med'}">● ${i==1||i==2?'High':i==3||i==5?'Low':'Medium'} priority</div><span class="pill">Open</span></div></div>`).join('')}</section>`}
function more(){let ops=['Refunds','Soil Tests','Milk Collection','MAPPIN Logistics','Agricultural Loans'], acc=['Profile','Notifications','Reports & Statements','Settings','Privacy & Security','Help Center'];return `<section class="page">${head('More','Tools, account & support')}<div class="more-card" onclick="go('profile')"><div class="avatar">RK</div><div><h2>Rajesh Kumar</h2><div>GRM-PTR-00482 · Ace Leader</div></div><span class="chev">›</span></div><div class="label">OPERATIONS</div><div class="card">${ops.map((o,i)=>`<div class="more-row"><div class="roundico">${icon(['banknote','flask-conical','milk','truck','sprout'][i])}</div><h3>${o}</h3><b style="margin-left:auto">›</b></div>`).join('')}</div><div class="label">ACCOUNT</div><div class="card">${acc.map((o,i)=>`<div class="more-row" onclick="${o=='Profile'?'go(\'profile\')':o=='Notifications'?'go(\'notifications\')':'toast(\'Coming soon\')'}"><div class="roundico">${icon(['user','bell','file-text','settings','shield-check','circle-help'][i])}</div><h3>${o}</h3><b style="margin-left:auto">›</b></div>`).join('')}</div><div class="card signout" onclick="signOut()">${icon('log-out')} Sign out</div></section>`}
function profile(){return `<section class="page">${head('Profile','','<button class="edit">'+icon('pencil')+'</button>')}<div class="profile-center"><div class="avatar big">RK</div><h2>Rajesh Kumar</h2><div class="muted">GRM-PTR-00482 · Member since Mar 2022</div><span class="badge">♙ Ace Leader</span></div><div class="card profile-stats"><div><b>1,284</b><br><span class="muted">FARMERS</span></div><div><b>₹36.50 L</b><br><span class="muted">DISBURSED</span></div><div><b>482T</b><br><span class="muted">CROPS</span></div></div><div class="section-title"><h2>Contact</h2></div><div class="card"><div class="info-row">${icon('phone')}<div><span class="muted">Phone</span><br><b>+91 98XXXXXX12</b></div></div><div class="info-row">${icon('mail')}<div><span class="muted">Email</span><br><b>rajesh.k@gramology.in</b></div></div><div class="info-row">${icon('map-pin')}<div><span class="muted">District</span><br><b>Sitapur, UP</b></div></div></div><div class="section-title"><h2>Partner benefits</h2></div>${['10% Company Share Participation','Zoom Panel Representation','Daily 5% Social Income','₹0.10/kg Crop Commission'].map(x=>`<div class="benefit">${x}</div>`).join('')}</section>`}
function notifications(){let n=[['info','New farmer onboarded','Pooja Sharma joined under your network.','10m'],['triangle-alert','Payment failed','TXN-44207 to Hari Om was declined.','1h'],['triangle-alert','Ticket escalated','TKT-300 marked High priority.','3h'],['check-circle','Commission credited','₹4,820 added to your wallet.','Yesterday'],['info','MSP rate updated','Wheat MSP revised to ₹2,425/qtl.','2d']];return `<section class="page">${head('Notifications','5 updates','<b class="green" onclick="toast(\'All notifications marked read\')">Mark all read</b>')}<div class="card" style="border-radius:0;margin:0 -22px;border-left:0;border-right:0;box-shadow:none">${n.map(x=>`<div class="notify"><div class="roundico">${icon(x[0])}</div><div><h3>${x[1]}</h3><div class="muted">${x[2]}</div></div><span class="time">${x[3]}</span></div>`).join('')}</div></section>`}
function toast(t){let el=$('#toast');el.textContent=t;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),1800)}
function login(){
  if (loginStep === 1) {
    return `<section class="page login-page">
      <div class="login-container">
        <img src="gramology.png" class="login-logo" alt="Gramology Logo">
        <h2>Login</h2>
        <p class="muted">Enter your registered mobile number to receive a one-time password (OTP)</p>
        <div class="input-group">
          <span class="input-prefix">+91</span>
          <input type="tel" id="phone-input" placeholder="Enter 10-digit number" maxlength="10" value="${loginPhone}" oninput="loginPhone=this.value">
        </div>
        <button class="btn-primary" onclick="sendOTP()">Send OTP</button>
      </div>
    </section>`;
  } else {
    return `<section class="page login-page">
      <div class="login-container">
        <img src="gramology.png" class="login-logo" alt="Gramology Logo">
        <h2>Verify OTP</h2>
        <p class="muted">We have sent a verification code to <b>+91 ${loginPhone}</b></p>
        <div class="otp-inputs">
          <input type="tel" class="otp-box" maxlength="1" onkeyup="moveOTP(this, 1)" id="otp-1">
          <input type="tel" class="otp-box" maxlength="1" onkeyup="moveOTP(this, 2)" id="otp-2">
          <input type="tel" class="otp-box" maxlength="1" onkeyup="moveOTP(this, 3)" id="otp-3">
          <input type="tel" class="otp-box" maxlength="1" onkeyup="moveOTP(this, 4)" id="otp-4">
        </div>
        <button class="btn-primary" onclick="verifyOTP()">Verify & Login</button>
        <div class="login-links">
          <span class="link" onclick="resendOTP()">Resend OTP</span>
          <span class="separator">·</span>
          <span class="link" onclick="changePhone()">Change Number</span>
        </div>
      </div>
    </section>`;
  }
}
function sendOTP(){
  const phone = loginPhone.trim();
  if (phone.length !== 10 || isNaN(phone)) {
    toast('Please enter a valid 10-digit phone number');
    return;
  }
  loginStep = 2;
  render();
  toast('OTP sent successfully');
  setTimeout(() => {
    const firstBox = document.getElementById('otp-1');
    if (firstBox) firstBox.focus();
  }, 50);
}
function moveOTP(el, idx){
  if (el.value.length === 1 && idx < 4) {
    document.getElementById('otp-' + (idx + 1)).focus();
  } else if (el.value.length === 0 && idx > 1) {
    document.getElementById('otp-' + (idx - 1)).focus();
  }
}
function verifyOTP(){
  const otp = [1, 2, 3, 4].map(i => document.getElementById(`otp-${i}`).value).join('');
  if (otp.length < 4) {
    toast('Please enter the 4-digit OTP');
    return;
  }
  localStorage.setItem('isLoggedIn', 'true');
  page = 'home';
  loginStep = 1;
  loginPhone = '';
  render();
  toast('Welcome back, Rajesh Kumar!');
}
function changePhone(){
  loginStep = 1;
  render();
}
function resendOTP(){
  toast('OTP resent successfully');
}
function signOut(){
  localStorage.removeItem('isLoggedIn');
  page = 'login';
  render();
  toast('Signed out successfully');
}
function videoPage(){
  // Safety check: if the video fails to play, is stuck, or is blocked by local browser restrictions, skip after 2.5 seconds
  setTimeout(() => {
    const vid = document.querySelector('.intro-video');
    if (page === 'video' && (!vid || vid.paused || vid.currentTime === 0 || vid.readyState < 3)) {
      videoEnded();
    }
  }, 2500);

  return `<section class="page video-page">
    <video autoplay muted playsinline onended="videoEnded()" onerror="videoEnded()" onloadedmetadata="setSafetyTimeout(this)" class="intro-video">
      <source src="gramology-video.mp4" type="video/mp4">
    </video>
  </section>`;
}
function setSafetyTimeout(vid){
  const durationMs = (vid.duration || 15) * 1000 + 2000;
  setTimeout(() => {
    if (page === 'video') {
      videoEnded();
    }
  }, durationMs);
}
function videoEnded(){
  if (localStorage.getItem('isLoggedIn') === 'true') {
    page = 'home';
  } else {
    page = 'login';
  }
  render();
}
function render(){app.innerHTML={video:videoPage(),login:login(),home:home(),farmers:farmersPage(),payments:payments(),tickets:tickets(),more:more(),profile:profile(),notifications:notifications()}[page]; bottom(); lucide.createIcons()}
render();
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});
