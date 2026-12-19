const elements = document.querySelectorAll(".reveal")

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("active")
        }
    })
}) 

elements.forEach(function(element) {
    observer.observe(element)
})