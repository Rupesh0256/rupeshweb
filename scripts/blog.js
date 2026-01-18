// blog page scripts — populated from blognew.html data

document.addEventListener('DOMContentLoaded', () => {
  // Blog data from blognew.html
  const blogPosts = [
    {
      id: 1,
      title: "Design Thinking for Brands",
      excerpt: "A quick overview of how design thinking helps create memorable brands and better user experiences.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      category: "Design",
      url: "blogs/design-thinking.html"
    },
    {
      id: 2,
      title: "How I Learned Graphic Design Properly in 2026",
      excerpt: "A real, no-filter journey on how to learn graphic design step by step in 2026, avoiding the noise and focusing on fundamentals.",
      image: "https://scontent.fmct7-1.fna.fbcdn.net/v/t39.30808-6/484086824_625800586949266_5586192918429271878_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=107&ccb=1-7&_nc_sid=cc71e4&_nc_eui2=AeGucu5x0QTDjOgfL956P9fxw1cN8q-qlYHDVw3yr6qVgX8EyRvRmsYyEd-sYuM3QWXVuSFaGxeEO6U4EiYvbYx2&_nc_ohc=4qcFH0VX_XIQ7kNvwEcaEmT&_nc_oc=AdkmkaGGRqGD9Xax_oLWwClPydRXWSWj3O-vqEb9hWIMzkm5hNDSMJUsNxYV-THK8bw&_nc_zt=23&_nc_ht=scontent.fmct7-1.fna&_nc_gid=recfHlibIYIkJLM1sdVzNg&oh=00_AfpAwYhwPdv1asLEQpY69JuFXRKINRctjh7qaDmS8Msn3g&oe=69718369",
      category: "Graphic Design",
      url: "blogs/how-i-learned-graphic-design.html"
    },
    {
      id: 3,
      title: "Case Study: Artisan Bakery",
      excerpt: "How a cohesive brand system helped a local bakery increase foot traffic and online orders.",
      image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      category: "Case Study"
    },
    {
      id: 4,
      title: "The Psychology of Color in Branding",
      excerpt: "Understanding how color influences perception and decision-making in branding.",
      image: "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      category: "Design"
    },
    {
      id: 5,
      title: "Social Media Strategy for 2023",
      excerpt: "Key trends and tactics to maximize your social media presence this year.",
      image: "https://images.unsplash.com/photo-1611605698323-b1e99cfd37ea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      category: "Marketing"
    },
    {
      id: 6,
      title: "Building a Personal Brand Online",
      excerpt: "Step-by-step guide to establishing a strong personal brand in the digital space.",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      category: "Branding"
    },
    {
      id: 7,
      title: "UX Principles for Mobile Apps",
      excerpt: "Essential user experience principles to consider when designing mobile applications.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      category: "UX Design"
    },
    {
      id: 8,
      title: "SEO Fundamentals for Content Creators",
      excerpt: "Basic SEO principles every content creator should know to increase visibility.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      category: "SEO"
    },
    {
      id: 9,
      title: "The Future of Web Design",
      excerpt: "Emerging trends and technologies that will shape the future of web design.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      category: "Web Design"
    }
  ];

  // Render blog posts
  const blogGrid = document.querySelector('.blog-grid');
  if (!blogGrid) return;

  blogPosts.forEach((post, index) => {
    const article = document.createElement('article');
    article.className = 'blog-card';
    article.setAttribute('data-aos', 'fade-up');
    article.setAttribute('data-aos-delay', String((index * 100) + 100));

    article.innerHTML = `
      <img src="${post.image}" alt="${post.title}">
      <div class="card-body">
        <span class="category" style="color: var(--accent-gold); font-size: 0.9rem; font-weight: 500;">${post.category}</span>
        <h3>${post.title}</h3>
        <p class="blog-excerpt">${post.excerpt}</p>
        <a class="read-more" href="${post.url || '#'}">Read more →</a>
      </div>
    `;

    blogGrid.appendChild(article);
  });

  // Initialize pagination
  initializePagination();

  function initializePagination() {
    const perPage = 6;
    const grid = document.querySelector('.blog-grid');
    const items = Array.from(grid.querySelectorAll('.blog-card'));
    const totalPages = Math.ceil(items.length / perPage);
    let current = 1;

    function renderPage(page) {
      current = Math.max(1, Math.min(totalPages, page));

      // Hide all items
      items.forEach((item) => {
        item.style.display = 'none';
      });

      // Show items for current page
      const startIndex = (current - 1) * perPage;
      const endIndex = startIndex + perPage;

      for (let i = startIndex; i < endIndex && i < items.length; i++) {
        items[i].style.display = 'block';
      }
      
      // Refresh AOS animations so newly visible items appear
      if (window.AOS) setTimeout(() => window.AOS.refresh(), 100);

      renderControls();
    }

    function renderControls() {
      let controls = document.querySelector('.blog-pagination');

      if (!controls) {
        controls = document.createElement('div');
        controls.className = 'blog-pagination';
        grid.parentNode.insertBefore(controls, grid.nextSibling);
      }

      controls.innerHTML = '';

      // Prev button
      const prevButton = document.createElement('button');
      prevButton.textContent = 'Prev';
      prevButton.disabled = current === 1;
      prevButton.addEventListener('click', () => renderPage(current - 1));
      controls.appendChild(prevButton);

      // Page buttons
      for (let i = 1; i <= totalPages; i++) {
        const pageButton = document.createElement('button');
        pageButton.textContent = i;
        if (i === current) {
          pageButton.classList.add('active');
        }
        pageButton.addEventListener('click', () => renderPage(i));
        controls.appendChild(pageButton);
      }

      // Next button
      const nextButton = document.createElement('button');
      nextButton.textContent = 'Next';
      nextButton.disabled = current === totalPages;
      nextButton.addEventListener('click', () => renderPage(current + 1));
      controls.appendChild(nextButton);
    }

    // Initial render
    renderPage(1);
  }
});
