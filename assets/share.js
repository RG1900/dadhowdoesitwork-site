(function(){
document.querySelectorAll('button.share').forEach(function(b){
 if(!(navigator.share||navigator.clipboard)) return; b.hidden=false;
 b.addEventListener('click',function(){var u=b.getAttribute('data-url'),t=b.getAttribute('data-title');
  if(navigator.share){navigator.share({title:t,url:u}).catch(function(){});return}
  navigator.clipboard.writeText(u).then(function(){var o=b.textContent;b.textContent=b.getAttribute('data-done');setTimeout(function(){b.textContent=o},2500)})})})})();
