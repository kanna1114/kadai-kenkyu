// 画面のパーツがすべて読み込まれたら実行する設定
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Aさんが作ったボタン（testButton）を画面から探す
    const button = document.getElementById("testButton");
    
    // 2. ボタンがクリックされたときの動き（アラートを出す）を決める
    if (button) {
        button.addEventListener("click", function() {
            alert("合流テスト大成功！Aさんボタン作ってくれてありがとう！");
        });
    }
    
});