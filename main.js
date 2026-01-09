document.querySelector('form')?.addEventListener('submit', e=>{
  e.preventDefault();
  alert('نموذج مرسل (محاكاة)');
}); 
// نموذج التواصل
const contactForm = document.getElementById('contactForm');

contactForm?.addEventListener('submit', e => {
  e.preventDefault();
  alert('تم إرسال رسالتك بنجاح! (محاكاة)');
  contactForm.reset();
});