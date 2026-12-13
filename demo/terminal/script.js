(function () {
  const cmd = document.querySelector('#cmd'),
    log = document.querySelector('#history');
  function run(s) {
    s = s.trim();
    if (!s) return;
    if (s === 'clear') {
      log.textContent = '';
      cmd.value = '';
      return;
    }
    const db = {
      help: 'help     コマンド一覧\nls       ファイル一覧\npwd      現在のディレクトリ\nwhoami   ユーザー名\nls log/  観測ログ一覧\ncat notes.txt    メモを読む\ncat tide.csv     潮位を読む\ndate     現在の日時\nclear    画面を消去',
      ls: 'notes.txt    tide.csv    log/',
      pwd: '/home/guest',
      whoami: 'guest',
      'ls log/': 'morning.log',
      'cat log/morning.log':
        '06:20  sensor 01  connected\n06:23  pier west  sync ok\n06:31  3 samples written to tide.csv',
      'cat tide.csv': 'time,level_m\n06:20,0.92\n06:25,0.96\n06:30,1.02',
      'cat notes.txt':
        'Atlas field notes\n西桟橋の観測端末。今朝の記録は cat log/morning.log で確認できます。',
      date: new Date().toLocaleString('ja-JP'),
    };
    log.textContent +=
      '\n$ ' +
      s +
      '\n' +
      (Object.prototype.hasOwnProperty.call(db, s) ? db[s] : 'command not found: ' + s) +
      '\n';
    cmd.value = '';
  }
  document.querySelector('#shell').onsubmit = (e) => {
    e.preventDefault();
    run(cmd.value);
  };
  document.querySelectorAll('[data-choice]').forEach((b) => (b.onclick = () => run(b.textContent)));
})();
