export default class CallbackChat {
  constructor(container) {
    this.container = container;
    this.btn = container.querySelector('.chat-btn');
    this.form = container.querySelector('.chat-form');
    this.closeBtn = container.querySelector('.close-chat-btn');
    
    this.btn.addEventListener('click', () => this.showForm());
    this.closeBtn.addEventListener('click', () => this.hideForm());
    
    
    this.form.style.transition = 'transform 0.1s linear, opacity 0.1s linear';
    this.form.style.transformOrigin = 'bottom right';
    this.form.style.transform = 'scale(0)';
    this.form.style.opacity = '0';
  }
  
  showForm() {
    
    this.btn.style.transition = 'opacity 0.1s linear, visibility 0.1s linear';
    this.btn.style.opacity = '0';
    this.btn.style.visibility = 'hidden';
    
    
    this.form.classList.remove('hidden');
    
    setTimeout(() => {
      this.form.style.transform = 'scale(1)';
      this.form.style.opacity = '1';
    }, 10);
  }
  
  hideForm() {
    
    this.form.style.transform = 'scale(0)';
    this.form.style.opacity = '0';
    
    setTimeout(() => {
      this.form.classList.add('hidden');
      this.btn.style.opacity = '1';
      this.btn.style.visibility = 'visible';
    }, 100);
  }
}