import heartImg from '../img/heart.png';

export default class Liker {
  constructor(btn, container) {
    this.btn = btn;
    this.container = container;
    this.btn.addEventListener('click', () => this.createHeart());
  }
  
  createHeart() {
    const btnRect = this.btn.getBoundingClientRect();
    const containerRect = this.container.getBoundingClientRect();
    
    const heart = document.createElement('img');
    heart.src = heartImg;
    heart.style.width = '24px';
    heart.style.height = '24px';
    heart.style.position = 'absolute';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '100';
        
    const startX = btnRect.left + btnRect.width / 2 - containerRect.left - 12;
    const startY = btnRect.top - containerRect.top - 12;
    
    heart.style.left = startX + 'px';
    heart.style.top = startY + 'px';
    
    // Траектории
    const trajectories = [
      [0, -25, 0, 25, 0],   
      [0, 0, 25, -25, 0],   
      [0, 0, -25, 25, 0],   
      [0, 25, 0, -25, 0]    
    ];
    const traj = trajectories[Math.floor(Math.random() * trajectories.length)];
    
    // Анимация
    heart.animate([
      { transform: `translateX(${traj[0]}px) translateY(0px)`, opacity: 1 },
      { transform: `translateX(${traj[1]}px) translateY(-50px)`, opacity: 1 },
      { transform: `translateX(${traj[2]}px) translateY(-100px)`, opacity: 1 },
      { transform: `translateX(${traj[3]}px) translateY(-150px)`, opacity: 0.5 },
      { transform: `translateX(${traj[4]}px) translateY(-200px)`, opacity: 0 }
    ], {
      duration: 500,
      easing: 'ease-out',
      fill: 'forwards'
    });
    
    this.container.appendChild(heart);
        
    heart.addEventListener('finish', () => {
      heart.remove();
    });
  }
}