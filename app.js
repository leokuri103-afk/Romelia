const toast = document.querySelector('#toast');
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
}

document.querySelectorAll('.suggestion').forEach((button) => {
  button.addEventListener('click', () => showToast(`「${button.dataset.name}」を${button.dataset.type}に追加しました`));
});
document.querySelector('#add-slot').addEventListener('click', () => showToast('追加したいカテゴリを選んでください'));
document.querySelector('.share').addEventListener('click', () => showToast('共有リンクをコピーしました'));
document.querySelector('.ghost').addEventListener('click', () => showToast('下書きを保存しました'));
