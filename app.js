const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
const chatSeed = [
  ['@akira_loop', 'The Telegram profile sync worked instantly.'],
  ['@nova_zen', 'Referral link copied and ready to share.'],
  ['@ryo_grid', 'This layout feels native in Telegram.'],
  ['@mika_drop', 'TON tab looks clean on mobile.'],
  ['@kai_focus', 'Invite bonus banner is live.'],
  ['@yuna_vault', 'Preview mode outside Telegram also works.']
];
const wallets = {
  BTC: 'bc1q-lumina-demo-btc-wallet-8291',
  ETH: '0xLuminaDemoEthWallet42085AA31',
  TON: 'UQ-LuminaDemoTonWallet-telegram-ui-9912'
};

const els = {
  sidebar: document.getElementById('sidebar'),
  menuBtn: document.getElementById('menuBtn'),
  tgName: document.getElementById('tgName'),
  tgUsername: document.getElementById('tgUsername'),
  tgId: document.getElementById('tgId'),
  tgPlatform: document.getElementById('tgPlatform'),
  tgStartParam: document.getElementById('tgStartParam'),
  tgStatus: document.getElementById('tgStatus'),
  copyReferralBtn: document.getElementById('copyReferralBtn'),
  expandBtn: document.getElementById('expandBtn'),
  walletAddress: document.getElementById('walletAddress'),
  copyAddressBtn: document.getElementById('copyAddressBtn'),
  walletTabs: [...document.querySelectorAll('.wallet-tab')],
  chatFeed: document.getElementById('chatFeed'),
  chatInput: document.getElementById('chatInput'),
  chatSendBtn: document.getElementById('chatSendBtn'),
  onlineCount: document.getElementById('onlineCount')
};

function setProfile() {
  if (tg) {
    try {
      tg.ready();
      tg.expand();
      const user = tg.initDataUnsafe?.user;
      const start = tg.initDataUnsafe?.start_param || 'None';
      const fullName = [user?.first_name, user?.last_name].filter(Boolean).join(' ') || 'Telegram User';
      els.tgName.textContent = fullName;
      els.tgUsername.textContent = user?.username ? '@' + user.username : 'No public username';
      els.tgId.textContent = user?.id ? String(user.id) : 'Not provided';
      els.tgPlatform.textContent = tg.platform || 'Telegram';
      els.tgStartParam.textContent = start;
      els.tgStatus.textContent = user ? 'Connected inside Telegram' : 'Opened in Telegram';
      if (tg.themeParams?.bg_color) {
        document.documentElement.style.setProperty('--bg', tg.themeParams.bg_color);
      }
      if (tg.themeParams?.secondary_bg_color) {
        document.documentElement.style.setProperty('--panel', tg.themeParams.secondary_bg_color);
      }
      if (tg.themeParams?.button_color) {
        document.documentElement.style.setProperty('--primary', tg.themeParams.button_color);
      }
      if (tg.themeParams?.button_text_color) {
        document.documentElement.style.setProperty('--button-text', tg.themeParams.button_text_color);
      }
    } catch (e) {
      els.tgStatus.textContent = 'Telegram detected with limited data';
    }
  } else {
    els.tgStatus.textContent = 'Preview mode in browser';
  }
}

function renderMsg(user, text) {
  const div = document.createElement('div');
  div.className = 'chat-msg';
  div.innerHTML = `<div class="chat-user">${user}</div><div class="chat-text">${text}</div>`;
  els.chatFeed.appendChild(div);
  els.chatFeed.scrollTop = els.chatFeed.scrollHeight;
  while (els.chatFeed.children.length > 8) {
    els.chatFeed.removeChild(els.chatFeed.firstChild);
  }
}

chatSeed.slice(0,4).forEach(([u,t]) => renderMsg(u,t));
setInterval(() => {
  const [u,t] = chatSeed[Math.floor(Math.random() * chatSeed.length)];
  renderMsg(u,t);
  const current = parseInt(els.onlineCount.textContent, 10) || 3642;
  els.onlineCount.textContent = String(current + (Math.random() > 0.5 ? 1 : -1));
}, 2400);

els.walletTabs.forEach(btn => {
  btn.addEventListener('click', () => {
    els.walletTabs.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    els.walletAddress.textContent = wallets[btn.dataset.type];
  });
});

els.copyAddressBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(els.walletAddress.textContent.trim());
    els.copyAddressBtn.textContent = 'Copied';
    setTimeout(() => els.copyAddressBtn.textContent = 'Copy address', 1200);
  } catch {}
});

els.copyReferralBtn.addEventListener('click', async () => {
  const username = tg?.initDataUnsafe?.user?.username || 'preview_user';
  const url = `https://t.me/your_bot/app?startapp=ref_${username}`;
  try {
    await navigator.clipboard.writeText(url);
    els.copyReferralBtn.textContent = 'Copied referral';
    setTimeout(() => els.copyReferralBtn.textContent = 'Copy referral link', 1200);
  } catch {}
});

els.expandBtn.addEventListener('click', () => {
  if (tg) tg.expand();
});

els.chatSendBtn.addEventListener('click', () => {
  const value = els.chatInput.value.trim();
  if (!value) return;
  renderMsg('@you', value);
  els.chatInput.value = '';
});

els.chatInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') els.chatSendBtn.click();
});

els.menuBtn?.addEventListener('click', () => {
  els.sidebar.classList.toggle('open');
});

setProfile();
