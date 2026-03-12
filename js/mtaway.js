
    tns({
      autoplay: true,
      autoplayButtonOutput: false,
      mouseDrag: true,
      gutter: 0,
      container: ".testimonial-one-active",
      center: true,
      nav: true,
      controls: false,
      speed: 400,
      controlsText: [
        '<i class="lni lni-arrow-left-circle"></i>',
        '<i class="lni lni-arrow-right-circle"></i>',
      ],
      responsive: {
        0: {
          items: 1,
        },

        992: {
          items: 2,
        },
        1200: {
          items: 3,
        },
      },
    });

    //





    document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll('.counter');
    let started = false;
    
    function easeOutQuad(t) {
      return t * (2 - t); 
    }
    
    function animateCounter(counter) {
      const target = parseFloat(counter.dataset.target);
      const format = counter.dataset.format || "";
      const duration = 1000; 
      const startTime = performance.now();
      
      function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeOutQuad(progress);
        const value = target * eased;
        
        if (format === "%") {
          counter.innerText = value.toFixed(2);
        } else {
          counter.innerText = value.toFixed(0);
        }
        
        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          counter.innerText = target + format;
        }
      }
      
      requestAnimationFrame(update);
    }
    

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !started) {
          counters.forEach(counter => animateCounter(counter));
          started = true;
        }
      });
    }, { threshold: 0.35 });
    
    observer.observe(document.querySelector('.counter').parentNode.parentNode);
  });


  //


  const whatsappBtn = document.getElementById('whatsapp-btn');

  // Показ кнопки после прокрутки 200px
  window.addEventListener('scroll', () => {
    if(window.scrollY > 200) {
      whatsappBtn.style.display = 'block';
    } else {
      whatsappBtn.style.display = 'none';
    }
  });


  //


flatpickr("#tourDate", {
    locale: "en",
    dateFormat: "d.m.Y",
    minDate: "today",
    disableMobile: true
  });

  // Логика перехода на другую страницу
  document.getElementById('bookBtn').addEventListener('click', function() {
    const from = document.getElementById('fromCity').value;
    const to = document.getElementById('toCity').value;
    const date = document.getElementById('tourDate').value;

    if (from && to && date) {
      // Формируем адрес с данными
      const url = `tours.html?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${encodeURIComponent(date)}`;
      // Переходим
      window.location.href = url;
    } else {
      alert("Please fill in all fields");
    }
  });


  //


  var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,      // На мобилках по одной карточке
    spaceBetween: 20,      // Расстояние между ними
    loop: true,            // Бесконечная прокрутка
    autoplay: {
      delay: 3000,         // Пауза 3 секунды перед перелистыванием
      disableOnInteraction: false, // Не останавливать при клике
    },
    speed: 1000,           // Скорость самого перехода (плавность)
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    // Адаптивные точки
    breakpoints: {
      640: {
        slidesPerView: 2,  // Планшеты
      },
      1024: {
        slidesPerView: 3,  // Маленькие ноутбуки
      },
      1200: {
        slidesPerView: 4,  // Большие экраны
      },
    },
  });



  //

    document.querySelectorAll('.rating-row').forEach(row => {
    const bar = row.querySelector('.progress-bar');
    const percent = row.dataset.percent;
    setTimeout(() => {
      bar.style.width = percent + '%';
    }, 300);
  });

  /* Likes */
  document.querySelectorAll('.like-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const span = btn.querySelector('span');
      span.textContent = +span.textContent + 1;
      btn.style.color = '#a51515';
    });
  });

  /* Fake sort */
  document.getElementById('sortBtn').addEventListener('click', () => {
    const list = document.getElementById('reviews');
    list.style.display = 'flex';
    list.style.flexDirection =
      list.style.flexDirection === 'column-reverse'
        ? 'column'
        : 'column-reverse';
  });
