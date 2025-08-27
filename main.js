  const canvas = document.getElementById('lines');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let darkMode = true;
    const starCount = 200;
    const stars = [];

    function createStars(){
      stars.length = 0;
      for(let i=0;i<starCount;i++){
        stars.push({x:Math.random()*canvas.width, y:Math.random()*canvas.height, color:'#ff2a2a'});
      }
    }

    createStars();

    function drawLine(mouseX, mouseY){
      ctx.clearRect(0,0,canvas.width,canvas.height);
      stars.forEach(s=>{
        ctx.beginPath();
        ctx.arc(s.x, s.y, 3, 0, Math.PI*2);
        ctx.fillStyle = s.color;
        ctx.fill();

        const dx = mouseX - s.x;
        const dy = mouseY - s.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if(dist < 100){
          ctx.beginPath();
          ctx.moveTo(mouseX, mouseY);
          ctx.lineTo(s.x, s.y);
          ctx.strokeStyle = 'rgba(255,0,0,0.7)';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      });
    }

    document.addEventListener('mousemove', e=>{
      drawLine(e.clientX, e.clientY);
    });

    window.addEventListener('resize', ()=>{
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      createStars();
    });

    const modeBtn = document.querySelector('.mode-toggle');
    const title = document.querySelector('.title');
    const contactText = document.querySelector('.contact-text');
    const socialLinks = document.querySelectorAll('.socials a');

    modeBtn.addEventListener('click', ()=>{
      darkMode = !darkMode;
      document.body.style.background = darkMode ? '#000' : '#fff';
      stars.forEach(s=> s.color = '#ff2a2a');
      const color = darkMode ? '#fff' : '#000';
      title.style.color = color;
      contactText.style.color = color;
      socialLinks.forEach(a => a.style.color = color);
    });