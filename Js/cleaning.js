
    // Smooth scroll for any anchor links
    document.addEventListener('scroll', function () {
      const scrollPosition = window.scrollY
      const heroBg = document.querySelector('.hero-bg')
      if (heroBg) {
        heroBg.style.transform = `scale(1.05) translateY(${
          scrollPosition * 0.05
        }px)`
      }
    })    


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 70,
            behavior: 'smooth'
          });
        }
      });
    });
    
    // Add click event for quote button
    document.querySelector('.quote-btn').addEventListener('click', function() {
      // You could replace this with a modal or form submission
      alert('Thank you for your interest! Our team will contact you shortly.');
      
      // Alternative: scroll to contact form if it exists
      // const contactForm = document.querySelector('#contact-form');
      // if (contactForm) {
      //   contactForm.scrollIntoView({ behavior: 'smooth' });
      // }
    });
    
    // Optional: Animate content on scroll
    const observerOptions = {
      threshold: 0.3,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = 1;
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);
    
    // Add initial styles and observe elements
    window.addEventListener('DOMContentLoaded', () => {
      const animatedElements = document.querySelectorAll('.commercial-content, .commercial-image');
      
      animatedElements.forEach(el => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
      });
    });
  

    document.addEventListener('DOMContentLoaded', function () {
      const lazyImages = document.querySelectorAll('img[data-src]')

      if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const image = entry.target
              image.src = image.dataset.src
              imageObserver.unobserve(image)
            }
          })
        })

        lazyImages.forEach((img) => imageObserver.observe(img))
      } else {
        // Fallback for browsers that don't support IntersectionObserver
        lazyImages.forEach((img) => {
          img.src = img.dataset.src
        })
      }
    })

    // Animation on scroll
    const observerOptions1 = {
      threshold: 0.2,
      rootMargin: '0px 0px -50px 0px',
    }

    const observer1 = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (entry.target.classList.contains('fade-in-left')) {
            entry.target.style.opacity = 1
            entry.target.style.transform = 'translateX(0)'
          } else if (entry.target.classList.contains('fade-in-right')) {
            entry.target.style.opacity = 1
            entry.target.style.transform = 'translateX(0)'
          } else {
            entry.target.style.opacity = 1
            entry.target.style.transform = 'translateY(0)'
          }
          observer1.unobserve(entry.target)
        }
      })
    }, observerOptions1)

    // Add initial styles and observe elements
    window.addEventListener('DOMContentLoaded', () => {
      const servicesContent = document.querySelector('.services-content')
      const servicesImage = document.querySelector('.services-image')

      if (servicesContent) {
        servicesContent.classList.add('fade-in-right')
        servicesContent.style.opacity = 0
        servicesContent.style.transform = 'translateX(30px)'
        servicesContent.style.transition =
          'opacity 0.8s ease, transform 0.8s ease'
        observer1.observe(servicesContent)
      }

      if (servicesImage) {
        servicesImage.classList.add('fade-in-left')
        servicesImage.style.opacity = 0
        servicesImage.style.transform = 'translateX(-30px)'
        servicesImage.style.transition =
          'opacity 0.8s ease, transform 0.8s ease'
        observer1.observe(servicesImage)
      }
    })




    document.addEventListener('DOMContentLoaded', function() {
      const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      };
      
      const logoContainers = document.querySelectorAll('.logo-container');
      
      // Set initial state for animation
      logoContainers.forEach((container, index) => {
        container.style.opacity = 0;
        container.style.transform = 'translateY(20px)';
        container.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        // Stagger the animation delay
        container.style.transitionDelay = `${index * 0.1}s`;
      });
      
      // Create observer for animation
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
          }
        });
      }, observerOptions);
      
      // Observe each logo container
      logoContainers.forEach(container => {
        observer.observe(container);
      });
    });








    document.addEventListener('DOMContentLoaded', function () {
      const observerOptions2 = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }

      const logoContainers = document.querySelectorAll('.logo-container')

      // Set initial state for animation
      logoContainers.forEach((container, index) => {
        container.style.opacity = 0
        container.style.transform = 'translateY(20px)'
        container.style.transition = 'opacity 0.5s ease, transform 0.5s ease'
        // Stagger the animation delay
        container.style.transitionDelay = `${index * 0.1}s`
      })

      // Create observer for animation
      const observer2 = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = 1
            entry.target.style.transform = 'translateY(0)'
          }
        })
      },observerOptions2)

      // Observe each logo container
      logoContainers.forEach((container) => {
        observer2.observe(container)
      })
    })




    document.addEventListener('DOMContentLoaded', function () {
      const serviceCards = document.querySelectorAll('.service-card')

      serviceCards.forEach((card) => {
        card.addEventListener('click', function (e) {
          // The actual navigation happens through the <a> tag href
          // This is just to provide additional functionality if needed
          console.log(`Navigating to ${this.id} page`)
        })
      })
    })



// footer Script
    

function validateForm() {
  var response = grecaptcha.getResponse()
  if (response.length == 0) {
    alert('Please verify you are not a robot.')
    return false
  }
  alert('Form submitted successfully!')
  // You would typically send data to server here
  return false // Prevent actual submission for demo
}



  document.addEventListener("DOMContentLoaded", function () {
    // Handle nested dropdown clicks
    document.querySelectorAll('.dropdown-submenu > a').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();

        // Close other open submenus
        document.querySelectorAll('.dropdown-submenu').forEach(function (submenu) {
          if (submenu !== el.parentElement) {
            submenu.classList.remove('show');
          }
        });

        // Toggle current submenu
        el.parentElement.classList.toggle('show');
      });
    });

    // Close submenu when clicking outside
    document.addEventListener('click', function () {
      document.querySelectorAll('.dropdown-submenu').forEach(function (submenu) {
        submenu.classList.remove('show');
      });
    });
  });




  


