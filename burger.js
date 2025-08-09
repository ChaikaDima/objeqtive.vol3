function toggleMenu() {
  const sidebar = document.querySelector('.sidebar')

  if (sidebar.classList.contains('open')) {
    sidebar.classList.remove('open')
    sidebar.classList.add('close')

    setTimeout(() => {
      sidebar.classList.remove('close')
      sidebar.style.display = 'none'
    }, 300) // время совпадает с animation-duration
  } else {
    sidebar.style.display = 'flex'
    sidebar.classList.remove('close')
    sidebar.classList.add('open')
  }
}
