export default class Collapse {
  constructor(btn, content) {
    this.btn = btn;
    this.content = content;
    this.isOpen = false;
    
    this.content.style.overflow = 'hidden';
    this.content.style.transition = 'height 0.3s ease-out';
    this.content.style.height = '0px';
    
    this.btn.addEventListener('click', () => this.toggle());
  }
  
  toggle() {
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }
  
  open() {
    const inner = this.content.querySelector('.collapse-inner');
    const height = inner.getBoundingClientRect().height;
    this.content.style.height = height + 'px';
    this.isOpen = true;
  }
  
  close() {
    this.content.style.height = '0px';
    this.isOpen = false;
  }
}