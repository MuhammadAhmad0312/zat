document.addEventListener('DOMContentLoaded', function () {
  const isDesktop = window.innerWidth >= 992

  // Ensure all nested dropdowns are hidden on load
  document
    .querySelectorAll('.dropdown-submenu .dropdown-menu')
    .forEach(function (submenu) {
      submenu.classList.remove('show')
    })

  // Only bind mobile toggle on smaller screens
  if (!isDesktop) {
    document
      .querySelectorAll('.dropdown-submenu > a')
      .forEach(function (element) {
        element.addEventListener('click', function (e) {
          e.preventDefault()
          const nextEl = this.nextElementSibling
          if (nextEl && nextEl.classList.contains('dropdown-menu')) {
            nextEl.classList.toggle('show')

            // Optional: close other open submenus
            document
              .querySelectorAll('.dropdown-submenu .dropdown-menu')
              .forEach(function (el) {
                if (el !== nextEl) el.classList.remove('show')
              })
          }
        })
      })
  }
})
